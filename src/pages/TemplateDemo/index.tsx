import React, { useRef, useState } from 'react';
import AgendaTextEditor from 'src/components/common/AgendaTextEditorWithTemplates';

import Button from 'src/components/common/Button'

type AgendaTextEditorRef = {
  getContent: () => string;
  setContent: (content: string) => void;
  insertTemplate: (template: any) => void;
};

const TemplateDemo: React.FC = () => {
  const editorRef = useRef<AgendaTextEditorRef>(null);
  const [agendaText, setAgendaText] = useState("");

  const handleGetContent = () => {
    if (editorRef.current) {
      const content = editorRef.current.getContent();
      console.log('Current content:', content);
      alert('Content logged to console');
    }
  };

  const handleClearContent = () => {
    if (editorRef.current) {
      editorRef.current.setContent('');
      setAgendaText('');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Template Demo - Agenda Text Editor</h1>
      <p>
        This demo shows the Agenda Text Editor with template functionality. 
        Click the "Template" button in the editor toolbar to open the template modal.
      </p>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <Button
          label="Get Content"
          variant="outlined"
          onClick={handleGetContent}
        />
        <Button
          label="Clear Content"
          variant="outlined"
          onClick={handleClearContent}
        />
      </div>

      <div style={{ border: '1px solid #e1e5e9', borderRadius: '8px', padding: '20px' }}>
        <AgendaTextEditor
          ref={editorRef}
          value={agendaText}
          setValue={setAgendaText}
          disabled={false}
        />
      </div>

      <div style={{ marginTop: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '5px' }}>
        <h3>Instructions:</h3>
        <ol>
          <li>Click the "Template" button in the editor toolbar</li>
          <li>Browse templates by category (Sales & Marketing, People & Organization, etc.)</li>
          <li>Click on any template to see its preview</li>
          <li>Click "Insert Template" to add it to your document</li>
          <li>The template content will be inserted at your cursor position</li>
        </ol>
      </div>
    </div>
  );
};

export default TemplateDemo;