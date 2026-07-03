// utils/mentionUtils.ts
import { ApiResponse } from "src/types/mentionUser";
import requests from "../Services/http.service";
import { getUniqueString } from './text';
import { Quill } from 'react-quill';
import { ServerlessSharedUser, ServerlessUser } from "../Services/httpServerless.service";

export const getUserProfilesDirect = async (): Promise<ApiResponse> => {
  try {
    const response = await ServerlessSharedUser.get<ApiResponse>(`/v1/user-profile/list?page=1&limit=50`);
    
    let responseData = response.data;
    
    if (typeof responseData === 'string') {
      try {
        responseData = JSON.parse(responseData);
      } catch (parseError) {
        console.error('Error parsing response data:', parseError);
        throw new Error('Invalid JSON response');
      }
    }
    
    return responseData;
  } catch (error) {
    console.error('Error fetching user profiles:', error);
    return {
      statusCode: "10000",
      message: "UserAssociation fetched successfully",
      data: {
        _id: "",
        userId: "",
        result: [],
        __v: 0
      }
    };
  }
};

// Custom Mention Blot for Quill
const Inline = Quill.import('blots/inline');
export class MentionBlot extends Inline {
  static blotName = 'mention';
  static tagName = 'span';
  static className = 'mention-tag';

  static create(data: { userId: string; name: string }) {
    const node = super.create();
    node.setAttribute('data-user-id', data.userId);
    node.setAttribute('data-mention-name', data.name);
    node.setAttribute('contenteditable', 'false');
    node.setAttribute('spellcheck', 'false');
    
    // Apply core styling
    node.style.cssText = `
      color: #ffffff !important;
      background-color: var(--primary) !important;
      padding: 2px 6px !important;
      border-radius: 12px !important;
      cursor: pointer !important;
      margin: 2px !important;
      text-decoration: none !important;
      font-weight: 500 !important;
      font-size: 15px !important;

    `;
    
    node.textContent = `@${data.name}`;
    return node;
  }

  static value(node: HTMLElement) {
    return {
      userId: node.getAttribute('data-user-id'),
      name: node.getAttribute('data-mention-name')
    };
  }

  optimize(context: any) {
    super.optimize(context);
    
    if (this.next && this.next.statics.blotName === 'mention') {
      const textBlot = Quill.import('blots/text');
      const spaceNode = textBlot.create(' ');
      this.parent.insertBefore(spaceNode, this.next);
    }
  }
}

// Convert HTML mentions to styled elements
export const convertMentionsToStyled = (editorRoot: HTMLElement) => {
  const mentions = editorRoot.querySelectorAll('.mention-tag');

  mentions.forEach((mention: Element) => {
    const htmlMention = mention as HTMLElement;
    const userId = htmlMention.getAttribute('data-user-id');
    const mentionName = htmlMention.getAttribute('data-mention-name');

    if (!userId || !mentionName) return;

    const content = htmlMention.textContent || '';
    const mentionRegex = /@[\w\s.-]+/g;
    const matches = content.match(mentionRegex);

    const parent = htmlMention.parentElement;
    if (!parent) return;

    // If more than one mention is merged
    if (matches && matches.length > 1) {
      matches.forEach((mentionText) => {
        const cleanName = mentionText.slice(1).trim(); // remove '@'
        const newSpan = document.createElement('span');
        newSpan.className = 'mention-tag';
        newSpan.setAttribute('data-user-id', userId); // Optional: map real userId if available
        newSpan.setAttribute('data-mention-name', cleanName);
        newSpan.setAttribute('contenteditable', 'false');
        newSpan.setAttribute('spellcheck', 'false');

        newSpan.style.cssText = `
          color: #ffffff !important;
          background-color: var(--primary) !important;
          padding: 2px 6px !important;
          border-radius: 12px !important;
          cursor: pointer !important;
          display: inline-block !important;
          margin: 2px !important;
          text-decoration: none !important;
          font-weight: 500 !important;
          white-space: nowrap !important;
          user-select: none !important;
          vertical-align: baseline !important;
          font-size: 15px !important;
        `;

        newSpan.textContent = mentionText;
        parent.insertBefore(newSpan, htmlMention);

        // Add space between mentions to avoid merging
        parent.insertBefore(document.createTextNode(' '), htmlMention);
      });

      parent.removeChild(htmlMention);
    } else {
      // Only one mention: ensure it's styled correctly
      const expectedText = `@${mentionName}`;
      if (htmlMention.textContent !== expectedText) {
        htmlMention.textContent = expectedText;
      }

      if (!htmlMention.style.backgroundColor) {
        htmlMention.style.cssText = `
          color: #ffffff !important;
          background-color: var(--primary) !important;
          padding: 2px 6px !important;
          border-radius: 12px !important;
          cursor: pointer !important;
          display: inline-block !important;
          margin: 2px !important;
          text-decoration: none !important;
          font-weight: 500 !important;
          white-space: nowrap !important;
          user-select: none !important;
          vertical-align: baseline !important;
          font-size: 15px !important;
        `;
        htmlMention.setAttribute('contenteditable', 'false');
        htmlMention.setAttribute('spellcheck', 'false');
      }
    }
  });
};