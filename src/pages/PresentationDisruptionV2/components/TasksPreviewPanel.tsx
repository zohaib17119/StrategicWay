import { useEffect } from 'react';

interface TasksPreviewPanelProps {
  heygenAppear: boolean;
  tasks: any[];
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onReject: () => void;
}

export const TasksPreviewPanel = ({
  heygenAppear,
  tasks,
  isOpen,
  onClose,
  onConfirm,
  onReject
}: TasksPreviewPanelProps) => {
  
  if (!heygenAppear || !isOpen || tasks.length === 0) {
    return null;
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '80%',
        maxWidth: '600px',
        maxHeight: '80vh',
        background: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '24px',
          background: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: '24px',
            fontWeight: 700,
            color: '#fff',
            textAlign: 'center'
          }}
        >
          Confirm Task Creation
        </h3>
        <p
          style={{
            margin: '8px 0 0 0',
            fontSize: '14px',
            color: 'rgba(255, 255, 255, 0.85)',
            textAlign: 'center'
          }}
        >
          Review {tasks.length} task{tasks.length > 1 ? 's' : ''} before creating
        </p>
      </div>

      {/* Tasks List */}
      <div
        style={{
          padding: '20px',
          overflowY: 'auto',
          flex: 1
        }}
      >
        {tasks.map((task, index) => (
          <div
            key={task.recommendationId || index}
            style={{
              background: 'rgba(255, 255, 255, 0.25)',
              backdropFilter: 'blur(20px)',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '12px',
              border: '1px solid rgba(255, 255, 255, 0.3)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div
                style={{
                  minWidth: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  color: '#fff',
                  fontSize: '14px'
                }}
              >
                {task.taskNumber}
              </div>
              <div style={{ flex: 1 }}>
                <h4
                  style={{
                    margin: '0 0 8px 0',
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#fff'
                  }}
                >
                  {task.title}
                </h4>
                {task.description && (
                  <p
                    style={{
                      margin: '0 0 8px 0',
                      fontSize: '13px',
                      color: 'rgba(255, 255, 255, 0.8)',
                      lineHeight: '1.5'
                    }}
                  >
                    {task.description}
                  </p>
                )}
                <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: 'rgba(255, 255, 255, 0.7)' }}>
                  <span>📅 Due: {task.dueDate}</span>
                  <span>🎯 {task.businessGoalTitle}</span>
                  <span>👤 Unassigned</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div
        style={{
          padding: '20px',
          background: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(255, 255, 255, 0.2)',
          display: 'flex',
          gap: '12px',
          justifyContent: 'center'
        }}
      >
        <button
          onClick={onReject}
          style={{
            padding: '12px 24px',
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(10px)',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
          }}
        >
          ✕ Regenerate Suggestions
        </button>
        <button
          onClick={onConfirm}
          style={{
            padding: '12px 32px',
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.4)';
          }}
        >
          ✓ Create These Tasks
        </button>
      </div>
    </div>
  );
};

