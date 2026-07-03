import { useAuth } from "src/hooks/useAuth";
import { useRobiChatBot } from "src/hooks/form/UseRobiBot";
import { Editor } from '@tinymce/tinymce-react';
import React, { useImperativeHandle, useRef, forwardRef, useState, useEffect } from "react";
import debounce from 'lodash/debounce';
import TemplateModal from 'src/components/common/TemplateModal';
import { ITemplate } from 'src/types/template';
import { useTemplate } from 'src/hooks/form/useTemplate';

interface AgendaTextEditorProps {
    value: string;
    setValue?: (value: string) => void;
    disabled?: boolean;
  }

const AgendaTextEditorComponent = forwardRef((props: AgendaTextEditorProps, ref) => {
  const { value, setValue, disabled } = props;
  const localEditorRef = useRef<any>(null);
  const { user } = useAuth();
  const { getRobiAnswer, getRobiAnswerWithFilter } = useRobiChatBot();
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  
  // Template hook
  const { getAllTemplates, getTemplatesGroupedByCategories } = useTemplate();

  // Load templates on component mount
  useEffect(() => {
    getAllTemplates();
  }, []);

    // Expose TinyMCE instance to parent via ref
    useImperativeHandle(ref, () => ({
      getEditor: () => localEditorRef.current,
      getContent: () => localEditorRef.current?.getContent(),
      setContent: (content: string) =>
        localEditorRef.current?.setContent(content),
      setOnChange: (callback: (content: string) => void) => {
        if (localEditorRef.current) {
          const editor = localEditorRef.current;

          // Use debounce for better performance
          const debouncedCallback = debounce(() => {
            const content = editor.getContent();
            callback(content);
          }, 500); 

          // Bind to 'input' for real-time content tracking
          editor.on("input", debouncedCallback);

          // also trigger on 'change' for blur/focus loss
          editor.on("change", () => {
            const content = editor.getContent();
            callback(content);
          });
        }
      },
      saveSelection: () => {
        if (localEditorRef.current) {
          return localEditorRef.current.selection.getBookmark(2, true);
        }
        return null;
      },
      restoreSelection: (bookmark) => {
        if (localEditorRef.current && bookmark) {
          localEditorRef.current.selection.moveToBookmark(bookmark);
        }
      },
      insertTemplate: (template: ITemplate) => {
        if (localEditorRef.current) {
          localEditorRef.current.insertContent(template.content);
        }
      },
    }));

    const AIFilterTitles = [
        'Summarize content', 'Improve writing', 'Simplify language', 'Expand upon', 'Trim content', 'Professional',
        'Casual', 'Direct', 'Confident', 'Friendly', 'Business', 'Legal', 'Journalism', 'Medical', 'Poetic'
    ]
    const ownAIReq = (request, respondWith) => {
        respondWith.string(async () => {
            if (AIFilterTitles?.includes(request?.query)) {
                let response = await getRobiAnswerWithFilter({
                    title: request?.query,
                    selectedText: request?.context
                })
                // @ts-ignore
                return response?.payload?.data || 'No response';
            } else {
                let response = await getRobiAnswer({
                    user_id: user?._id,
                    business_id: user?.businessId,
                    query: request.query,
                    user_role: user?.roleId?.name,
                    output: "html"
                })
                return response?.payload?.response || 'No response';
            }
        })
    };

    // Handle template selection from modal
    const handleTemplateSelect = (template: ITemplate) => {
        if (localEditorRef.current) {
            // Insert template content at cursor position
            localEditorRef.current.insertContent(template.content);
            
            // Trigger onChange if setValue is provided
            if (setValue) {
                const newContent = localEditorRef.current.getContent();
                setValue(newContent);
            }
        }
        setShowTemplateModal(false);
    };

    // Setup template configuration
    const setupTemplateHandler = (editor) => {
        // Additional template setup if needed
        console.log('Template handler setup complete');
    };

    return (
        <div>
            <Editor
                apiKey={import.meta.env.VITE_ROBI_TINY_EDITOR_API_KEY}
                init={{
                    setup(editor) {
                        localEditorRef.current = editor;
                        
                        // Add custom template button with template icon
                        editor.ui.registry.addButton('insertTemplate', {
                            text: 'Template',
                            icon: 'template',
                            tooltip: 'Insert Template',
                            onAction: () => {
                                setShowTemplateModal(true);
                            }
                        });

                        // Add custom template menu item to Insert menu
                        editor.ui.registry.addMenuItem('customTemplate', {
                            text: 'Template...',
                            icon: 'ai',
                            onAction: () => {
                                console.log('Template menu item clicked!');
                                setShowTemplateModal(true);
                                console.log('setShowTemplateModal(true) called from menu item');
                            }
                        });

                        // Add to Insert menu
                        editor.ui.registry.addMenuButton('insert', {
                            text: 'Insert',
                            fetch: (callback) => {
                                const items = [
                                    'image', 'link', 'media', 'template', 'customTemplate', 'table', 
                                    'hr', 'pagebreak', 'anchor', 'toc'
                                ];
                                callback(items);
                            }
                        });
                        
                        // Setup template handler to override default template dialog
                        setupTemplateHandler(editor);
                        
                        editor.ui.registry.addIcon(
                            'ai',
                            `
                        <svg width="33" height="26" viewBox="0 0 33 26" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                        <rect y="-0.101562" width="33" height="26" fill="url(#pattern0_8778_294156)"/>
                        <defs>
                        <pattern id="pattern0_8778_294156" patternContentUnits="objectBoundingBox" width="1" height="1">
                        <use xlink:href="#image0_8778_294156" transform="matrix(0.0060241 0 0 0.00764597 0 -0.000810936)"/>
                        </pattern>
                        <image id="image0_8778_294156" width="166" height="131" xlink:href="data:image/png;base64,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"/>
                        </defs>
                        </svg> 
                            `
                        );
                        editor.on('init', () => {
                            const allOp = editor.ui.registry.getAll()
                            if (allOp?.buttons?.aidialog) {
                                allOp.buttons.aidialog.tooltip = "Ask Robi";
                            }
                            if (allOp?.buttons?.aishortcuts) {
                                allOp.buttons.aishortcuts.tooltip = "Robi shortcuts";
                            }
                        })
                    },
                    plugins: 'anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount checklist mediaembed casechange export formatpainter pageembed linkchecker a11ychecker tinymcespellchecker permanentpen powerpaste advtable advcode editimage ai mentions tinycomments tableofcontents footnotes mergetags autocorrect typography inlinecss markdown',
                    toolbar: 'undo redo | insertTemplate | aidialog | askRobiButton | aishortcuts | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
                    tinycomments_mode: 'embedded',
                    tinycomments_author: 'Qambar',
                    mergetags_list: [
                        { value: 'First.Name', title: 'First Name' },
                        { value: 'Email', title: 'Email' },
                    ],
                    ai_request: (request, respondWith) => ownAIReq(request, respondWith),
                    highlight_on_focus: false,
                    ai_shortcuts: [
                        { title: 'Summarize content', prompt: 'Summarize content', selection: true },
                        { title: 'Improve writing', prompt: 'Improve writing', selection: true },
                        { title: 'Simplify language', prompt: 'Simplify language', selection: true },
                        { title: 'Expand upon', prompt: 'Expand upon', selection: true },
                        { title: 'Trim content', prompt: 'Trim content', selection: true },
                        {
                            title: 'Change Tone', subprompts: [
                                { title: 'Professional', prompt: 'Professional', selection: true },
                                { title: 'Casual', prompt: 'Casual', selection: true },
                                { title: 'Direct', prompt: 'Direct', selection: true },
                                { title: 'Confident', prompt: 'Confident', selection: true },
                                { title: 'Friendly', prompt: 'Friendly', selection: true }
                            ]
                        },
                        {
                            title: 'Change Styles', subprompts: [
                                { title: 'Business', prompt: 'Business', selection: true },
                                { title: 'Legal', prompt: 'Legal', selection: true },
                                { title: 'Journalism', prompt: 'Journalism', selection: true },
                                { title: 'Medical', prompt: 'Medical', selection: true },
                                { title: 'Poetic', prompt: 'Poetic', selection: true }
                            ]
                        }
                    ],

                }}
                // @ts-ignore 
                onChange={(editor) => setValue?.(editor?.level?.content)}
                initialValue={value}
                disabled={disabled} 
            />

            {/* Template Modal */}
            <TemplateModal
                show={showTemplateModal}
                setShow={setShowTemplateModal}
                onTemplateSelect={handleTemplateSelect}
            />

        </div>
    );
})

const AgendaTextEditor = AgendaTextEditorComponent;
export default AgendaTextEditor;