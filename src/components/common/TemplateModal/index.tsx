import React, { useState, useEffect, useRef } from 'react';
import { useTemplate } from 'src/hooks/form/useTemplate';
import { ITemplate, ITemplateModalProps } from 'src/types/template';
import { lazy } from 'react';
import styles from './styles.module.scss';
import Button from 'src/components/common/Button';


// Icons (you may need to import or use different icons based on your project)
const ChevronRightIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9,18 15,12 9,6"></polyline>
    </svg>
);

const DocumentIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2Z"></path>
        <polyline points="14,2 14,8 20,8"></polyline>
    </svg>
);

const LoadingSpinner = () => (
    <div style={{
        border: '2px solid #f3f3f3',
        borderTop: '2px solid #3498db',
        borderRadius: '50%',
        width: '20px',
        height: '20px',
        animation: 'spin 1s linear infinite'
    }}></div>
);

interface CategoryState {
    [categoryId: string]: boolean;
}

const TemplateModal: React.FC<ITemplateModalProps> = ({ show, setShow, onTemplateSelect }) => {
    const {
        templates,
        templateCategories,
        templatesByCategory,
        selectedTemplate,
        status,
        categoryStatus,
        getAllTemplates,
        getAllTemplateCategories,
        selectTemplate,
        clearTemplate,
    } = useTemplate();

    const [expandedCategories, setExpandedCategories] = useState<CategoryState>({});
    const previewRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (show) {
            getAllTemplates();
            getAllTemplateCategories();
            clearTemplate();
        }
    }, [show]);

    useEffect(() => {
        // Set initial expanded state - expand categories that have templates
        if (templateCategories.length > 0 && Object.keys(templatesByCategory).length > 0) {
            const initialExpandedState: CategoryState = {};
            templateCategories.forEach(category => {
                // Expand category if it has templates (using category name as key)
                const hasTemplates = templatesByCategory[category.name] && templatesByCategory[category.name].length > 0;
                initialExpandedState[category.name] = hasTemplates;
            });
            setExpandedCategories(initialExpandedState);
        }
    }, [templateCategories, templatesByCategory]);

    // Disable contenteditable in preview after render
    useEffect(() => {
        if (previewRef.current && selectedTemplate) {
            const allElements = previewRef.current.querySelectorAll('[contenteditable]');
            allElements.forEach((element) => {
                (element as HTMLElement).setAttribute('contenteditable', 'false');
            });
            // Also disable on the container itself
            previewRef.current.setAttribute('contenteditable', 'false');
        }
    }, [selectedTemplate]);

    const toggleCategory = (categoryId: string) => {
        setExpandedCategories(prev => ({
            ...prev,
            [categoryId]: !prev[categoryId]
        }));
    };

    const handleTemplateClick = (template: ITemplate) => {
        selectTemplate(template);
    };

    const handleInsertTemplate = () => {
        if (selectedTemplate) {
            onTemplateSelect(selectedTemplate);
            setShow(false);
        }
    };

    const handleClose = () => {
        setShow(false);
        clearTemplate();
    };

    const renderTemplateContent = (content: string) => {
        // If content is HTML, render it as HTML
        if (content.includes('<') && content.includes('>')) {
            return <div dangerouslySetInnerHTML={{ __html: content }} />;
        }
        // If content is plain text, preserve line breaks
        return <div style={{ whiteSpace: 'pre-wrap' }}>{content}</div>;
    };

    if (!show) return null;

    return (
        <div className={styles.templateModal}>
            <div className={styles.modal}>
                <div className={styles.modalContent}>
                    <div className={styles.modalHeader}>
                        <h2>Template</h2>
                        <h2>Preview</h2>
                        <button className={styles.closeButton} onClick={handleClose}>
                            ×
                        </button>
                    </div>

                    <div className={styles.modalBody}>
                        <div className={styles.leftPanel}>
                            {/* <div className={styles.panelHeader}>
                <h3>Template</h3>
              </div> */}

                            {categoryStatus === 'pending' || status === 'pending' ? (
                                <div className={styles.loadingState}>
                                    <LoadingSpinner />
                                    <div className={styles.loadingText}>Loading templates...</div>
                                </div>
                            ) : categoryStatus === 'error' || status === 'error' ? (
                                <div className={styles.errorState}>
                                    <div className={styles.errorText}>Failed to load templates</div>
                                </div>
                            ) : templateCategories.length === 0 ? (
                                <div className={styles.emptyState}>
                                    <div className={styles.emptyText}>No templates available</div>
                                </div>
                            ) : (
                                <div className={styles.categoriesList}>
                                    {templateCategories.map(category => {
                                        const categoryTemplates = templatesByCategory[category.name] || [];
                                        const isExpanded = expandedCategories[category.name];

                                        return (
                                            <div
                                                key={category._id}
                                                className={`${styles.categoryGroup} ${!isExpanded ? styles.collapsed : ''}`}
                                            >
                                                <div
                                                    className={`${styles.categoryHeader} ${isExpanded ? styles.expanded : ''}`}
                                                    onClick={() => toggleCategory(category.name)}
                                                >
                                                    <span>{category.name}</span>
                                                    <ChevronRightIcon />
                                                </div>

                                                {categoryTemplates.length > 0 && (
                                                    <div className={styles.templatesList}>
                                                        {categoryTemplates.map(template => (
                                                            <div
                                                                key={template._id}
                                                                className={`${styles.templateItem} ${selectedTemplate?._id === template._id ? styles.selected : ''
                                                                    }`}
                                                                onClick={() => handleTemplateClick(template)}
                                                            >
                                                                <DocumentIcon />
                                                                <span className={styles.templateTitle}>
                                                                    {template.title}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        <div className={styles.rightPanel}>
                            {/* <div className={styles.panelHeader}>
                <h3>Preview</h3>
              </div> */}

                            <div className={styles.previewContent}>
                                {selectedTemplate ? (
                                    <div className={styles.templatePreview}>
                                        <div className={styles.templateHeader}>
                                            <h1 className={styles.templateTitle}>{selectedTemplate.title}</h1>
                                            {selectedTemplate.description && (
                                                <p className={styles.templateDescription}>
                                                    {selectedTemplate.description}
                                                </p>
                                            )}
                                        </div>
                                        <div className={styles.templateContent} ref={previewRef} contentEditable={false} suppressContentEditableWarning>
                                            {renderTemplateContent(selectedTemplate.content)}
                                        </div>
                                    </div>
                                ) : (
                                    <div className={styles.noTemplateSelected}>
                                        <div className={styles.selectMessage}>
                                            Select a template from the list.
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className={styles.previewFooter}>
                                {/* <Button
                  label="Cancel"
                  variant="outlined"
                  onClick={handleClose}
                  customClasses={styles.button + ' ' + styles.secondary}
                /> */}
                                <Button
                                    label="Insert Template"
                                    variant="filled"
                                    onClick={handleInsertTemplate}
                                    disable={!selectedTemplate}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};

export default TemplateModal;