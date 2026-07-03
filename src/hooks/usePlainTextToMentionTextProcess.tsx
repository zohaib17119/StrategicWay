import { useNavigate } from "react-router-dom";
import { useMessages } from "src/hooks/form/useMessages";
import { useAuth } from "./useAuth";
import { useEffect, useState, useCallback } from "react";
import { getLinkPreviewApiKey } from "src/config/env";

// Define the ALL mention constant
const ALL_MENTION_ID = 'ALL';

export const useTextProcessor = () => {
  const { getDirectChatIdUsingUserIds } = useMessages(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  const getLinkPreviewHTML = useCallback(async (url: string, myMsg: boolean) => {
    const apiKey = getLinkPreviewApiKey();
    const endpoint = `https://api.linkpreview.net/?key=${apiKey}&q=${encodeURIComponent(url)}`;

    try {
      const res = await fetch(endpoint);
      const data = await res.json();

      if (data.error || !data.url) {
        return `<a href="${url}" style="color:#2394AE" target="_blank" rel="noopener noreferrer">${url} </a>`;
      }

      return myMsg ? `
        <a href="${data.url}" target="_blank" rel="noopener noreferrer"
           style="
             display: flex;
             align-items: center;
             text-decoration: none;
             border: 1px solid #e0e0e0;
             border-radius: 10px;
             overflow: hidden;
             font-family: Arial, sans-serif;
             margin-top: 0px;
           ">
          ${data.image ? `<img fetchPriority="high" decoding="async"src="${data.image}" alt="Preview" style="max-width: 150px; object-fit: cover;">` : ""}
          <div style="padding: 8px;">
            <h4 style="margin: 0; font-size: 14px; color: #111;">${data.title || url}</h4>
            <p style="margin: 4px 0 0; font-size: 12px; color: #555;">${data.description || ""}</p>
          </div>
        </a>` :
        `<a href="${data.url}" target="_blank" rel="noopener noreferrer"
           style="
             display: flex;
             align-items: center;
             text-decoration: none;
             border: 1px solid #e0e0e0;
             border-radius: 10px;
             overflow: hidden;
             font-family: Arial, sans-serif;
             margin-top: 5px;
           ">
          ${data.image ? `<img fetchPriority="high" decoding="async"src="${data.image}" alt="Preview" style="max-width: 180px; object-fit: cover;">` : ""}
          <div style="padding: 8px;">
            <h4 style="margin: 0; font-size: 14px; color:#e0e0e0;">${data.title || url}</h4>
            <p style="margin: 4px 0 0; font-size: 12px; color:#e0e0e0; ">${data.description || ""}</p>
          </div>
        </a>`;
    } catch (err) {
      console.error("Error fetching link preview:", err);
      return null;
    }
  }, []);

  const handleMentionClick = async (userId: string) => {
    // Exit early for @all mentions, empty IDs, or self-mentions
      if (!userId || String(userId).toUpperCase() === ALL_MENTION_ID || userId === user?._id) {
        console.log('Skipping navigation - @all or invalid user:', userId);
        return;
      }
      try {
        const response = await getDirectChatIdUsingUserIds({
          chatCreatorId: user?._id,
          chatRecipientId: userId,
          businessId: user?.businessId,
        });
        if (response?.id) navigate(`/messages/direct/${response.id}`);
      } catch (error) {
        console.error("Error navigating to chat:", error);
    }
  };

  // ✅ Individual LinkPreview component — handles its own async fetch
  const LinkPreview = ({ url, myMsg }) => {
    const [html, setHtml] = useState<string | null>(null);

    useEffect(() => {
      let mounted = true;
      getLinkPreviewHTML(url, myMsg).then((data) => {
        if (mounted) setHtml(data);
      });
      return () => {
        mounted = false;
      };
    }, [url]);

    if (!html) {
      // While loading, show fallback clickable link

     // return (
      //   <a href={url} target="_blank" rel="noopener noreferrer" className="c-primary">
      //     {url}
      //   </a>
      // );
      return <></>
    }

    // When loaded, show HTML preview
    return <div dangerouslySetInnerHTML={{ __html: html }} />;
  };

  const processTextWithMentionsAndLinks = (text: string, myMsg?: boolean,isReply?: boolean) => {
    if (!text) return [];

    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const mentionRegex = /\[@([^|]+)\|([^\]]+)\]/g;

    const parts: any[] = [];
    let lastIndex = 0;
    let partIndex = 0;

    const allMatches: Array<{
      type: "url" | "mention";
      match: RegExpExecArray;
      index: number;
      length: number;
    }> = [];

    let urlMatch;
    while ((urlMatch = urlRegex.exec(text)) !== null) {
      allMatches.push({
        type: "url",
        match: urlMatch,
        index: urlMatch.index,
        length: urlMatch[0].length,
      });
    }

    let mentionMatch;
    while ((mentionMatch = mentionRegex.exec(text)) !== null) {
      allMatches.push({
        type: "mention",
        match: mentionMatch,
        index: mentionMatch.index,
        length: mentionMatch[0].length,
      });
    }

    allMatches.sort((a, b) => a.index - b.index);

    allMatches.forEach((matchData) => {
      const { type, match, index } = matchData;

      if (index > lastIndex) {
        const beforeText = text.substring(lastIndex, index);
      if(isReply){
        if (beforeText) parts.push(<span key={`text-${partIndex++}`}>{beforeText}</span>);
      }else{
       if (beforeText) parts.push(<span className="prewordbreak"  key={`text-${partIndex++}`}><span key={`text-${partIndex++}`}>{beforeText}</span></span>);
    }
      }

      if (type === "url") {
        const url = match[0];
        // 👇 This now calls a small React component per link (async-safe)
        parts.unshift(<LinkPreview key={`preview-${partIndex++}`} url={url} myMsg={myMsg} />);
        parts.push(
          <a 
            key={`link-${partIndex++}`}
            href={match[0]} 
            target="_blank" 
            rel="noopener noreferrer" 
            className='c-primary'
          >
            {match[0]}
          </a>);
      } else if (type === "mention") {
        const [, mentionName, mentionUserId] = match;
        const isAll = String(mentionUserId).toUpperCase() === ALL_MENTION_ID;
        const className = isAll ? 'mention-tag mention-all' : 'mention-tag';
        
        parts.push(
          <span
            key={`mention-${partIndex++}`}
            className={className}
            data-is-all={isAll ? 'true' : 'false'}
            onClick={(e) => {
              // UPDATED: Prevent navigation for @all
              if (isAll) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Blocked @all click in text processor');
                return;
              }
              handleMentionClick(mentionUserId);
            }}
            style={{ cursor: isAll ? 'default' : 'pointer' }}
          >
            @{mentionName}
          </span>
        );
      }

      lastIndex = index + matchData.length;
    });

    if (lastIndex < text.length) {
      const remainingText = text.substring(lastIndex);
      if(isReply){
        if (remainingText) parts.push(<span key={`text-${partIndex++}`}> {remainingText}</span>);
      }else{
        if (remainingText) parts.push(<span className="prewordbreak ssss"  key={`text-${partIndex++}`}><span key={`text-${partIndex++}`}> {remainingText}</span></span>);
      }
    }

    if (parts.length === 0) parts.push(<span key="original-text">{text}</span>);
    return <pre className="prewordbreak" >{parts}</pre>;
  };

  return { processTextWithMentionsAndLinks };
};