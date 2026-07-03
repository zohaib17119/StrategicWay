import { useEffect, useState } from 'react';
import SocketService from 'src/Services/socket.service';

// ── Brand Design Tokens ───────────────────────────────────────────────────────
const C = {
  primary:    '#0F2C53', // Dark Blue  — headings, header bg
  secondary:  '#1E70A0', // Azure      — subtitles, labels
  teal:       '#2394AE', // Teal       — tag / accent highlight
  accent:     '#F5A41D', // Orange     — step numbers, accent bar
  body:       '#545454', // Dark Gray  — body text
  caption:    '#737373', // Gray       — captions, meta
  divider:    '#D9D9D9', // Light Gray — borders, separators
  bgLight:    '#F5F5F4', // Light BG   — card backgrounds
  white:      '#FFFFFF',
};

interface TasksListPanelProps {
  heygenAppear: boolean;
  currentSessionIdRef: React.MutableRefObject<string | null>;
  onTaskDelete?: (taskId: string, taskNumber: number, taskTitle: string) => void;
}

interface Task {
  taskId: string;
  title: string;
  description: string;
  dueDate: string | null;
  status: string;
  assignee: string;
  businessGoalId: string | null;
  businessGoalTitle: string;
  recommendationId: string | null;
  recommendationTitle: string | null;
  createdAt: string | null;
}

interface TaskGroup {
  businessGoalId: string;
  businessGoalTitle: string;
  tasks: Task[];
}

export const TasksListPanel = ({ heygenAppear, currentSessionIdRef, onTaskDelete }: TasksListPanelProps) => {
  const [tasksGrouped, setTasksGrouped]     = useState<TaskGroup[]>([]);
  const [isTasksPanelOpen, setIsTasksPanelOpen] = useState<boolean>(false);
  const [totalTasks, setTotalTasks]         = useState<number>(0);

  useEffect(() => {
    if (!heygenAppear) {
      setIsTasksPanelOpen(false);
      setTasksGrouped([]);
      setTotalTasks(0);
    }
  }, [heygenAppear]);

  useEffect(() => {
    if (!heygenAppear) return;

    const socket = SocketService.connect();

    const handleTasksList = (data: any) => {
      if (data.sessionId === currentSessionIdRef.current) {
        if (data.groupedByGoal && Array.isArray(data.groupedByGoal)) {
          setTasksGrouped(data.groupedByGoal);
          setTotalTasks(data.totalTasks || 0);
          setIsTasksPanelOpen(true);
        }
      }
    };

    const handleTaskDeleted = (data: any) => {
      if (data.sessionId === currentSessionIdRef.current) {
        setTasksGrouped(prevGroups => {
          const newGroups = prevGroups
            .map(group => ({ ...group, tasks: group.tasks.filter(t => t.taskId !== data.taskId) }))
            .filter(group => group.tasks.length > 0);
          const newTotal = newGroups.reduce((sum, g) => sum + g.tasks.length, 0);
          setTotalTasks(newTotal);
          if (newTotal === 0) setIsTasksPanelOpen(false);
          return newGroups;
        });
      }
    };

    socket.on('presentation-tasks-list',   handleTasksList);
    socket.on('presentation-task-deleted', handleTaskDeleted);

    return () => {
      socket.off('presentation-tasks-list',   handleTasksList);
      socket.off('presentation-task-deleted', handleTaskDeleted);
    };
  }, [heygenAppear, currentSessionIdRef]);

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'No due date';
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getStatusConfig = (status: string): { color: string; label: string } => {
    switch (status.toUpperCase()) {
      case 'COMPLETED':   return { color: '#10b981', label: 'Completed' };
      case 'IN_PROGRESS': return { color: C.secondary, label: 'In Progress' };
      case 'PENDING':     return { color: C.accent,   label: 'Pending' };
      case 'ERROR':       return { color: '#ef4444',  label: 'Error' };
      default:            return { color: C.caption,  label: status.replace('_', ' ') };
    }
  };

  return (
    <>
      {/* ── Toggle Button ─────────────────────────────────────────────────── */}
      {heygenAppear && totalTasks > 0 && (
        <button
          onClick={() => setIsTasksPanelOpen(!isTasksPanelOpen)}
          style={{
            position:        'absolute',
            left:            '20px',
            bottom:          '80px',
            zIndex:          20,
            padding:         '10px 18px',
            background:      C.primary,
            color:           C.white,
            border:          `2px solid ${C.accent}`,
            borderRadius:    '10px',
            cursor:          'pointer',
            fontFamily:      'Georgia, serif',
            fontSize:        '13px',
            fontWeight:      700,
            letterSpacing:   '0.03em',
            boxShadow:       `0 4px 18px rgba(15, 44, 83, 0.35)`,
            transition:      'all 0.25s ease',
            display:         'flex',
            alignItems:      'center',
            gap:             '8px',
            minWidth:        '148px',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background  = C.secondary;
            e.currentTarget.style.transform   = 'translateY(-2px)';
            e.currentTarget.style.boxShadow   = `0 8px 24px rgba(15, 44, 83, 0.45)`;
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background  = C.primary;
            e.currentTarget.style.transform   = 'translateY(0)';
            e.currentTarget.style.boxShadow   = `0 4px 18px rgba(15, 44, 83, 0.35)`;
          }}
        >
          {/* Orange accent dot */}
          <span style={{
            width: '8px', height: '8px',
            borderRadius: '50%',
            background: C.accent,
            flexShrink: 0,
          }} />
          <span>Tasks ({totalTasks})</span>
        </button>
      )}

      {/* ── Tasks Panel ───────────────────────────────────────────────────── */}
      {heygenAppear && totalTasks > 0 && isTasksPanelOpen && (
        <div style={{
          position:       'absolute',
          right:          '2%',
          top:            '2%',
          bottom:         '2%',
          width:          '35%',
          background:     C.white,
          boxShadow:      `0 8px 40px rgba(15, 44, 83, 0.18)`,
          borderRadius:   '16px',
          border:         `1px solid ${C.divider}`,
          borderTop:      `4px solid ${C.primary}`,
          zIndex:         25,
          display:        'flex',
          flexDirection:  'column',
          overflowY:      'auto',
          overflowX:      'hidden',
          containerType:  'size',
        }}>

          {/* ── Panel Header ──────────────────────────────────────────────── */}
          <div style={{
            padding:              '3cqh 3cqw',
            background:           C.primary,
            borderTopLeftRadius:  '12px',
            borderTopRightRadius: '12px',
            position:             'sticky',
            top:                  0,
            zIndex:               1,
            borderBottom:         `3px solid ${C.accent}`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                {/* Title — Georgia H1 style */}
                <h3 style={{
                  margin:        0,
                  fontFamily:    'Georgia, serif',
                  fontSize:      '4cqw',
                  fontWeight:    700,
                  color:         C.white,
                  letterSpacing: '0.02em',
                  lineHeight:    1.3,
                }}>
                  Tasks Created
                </h3>
                {/* Subtitle — Graphik style */}
                <p style={{
                  margin:     '0.6cqh 0 0 0',
                  fontFamily: 'Graphik, sans-serif',
                  fontSize:   '2.6cqw',
                  color:      'rgba(255,255,255,0.80)',
                  fontWeight: 400,
                }}>
                  {totalTasks} task{totalTasks !== 1 ? 's' : ''} from this presentation
                </p>
              </div>

              {/* Close button */}
              <button
                onClick={() => setIsTasksPanelOpen(false)}
                style={{
                  background:   'rgba(255,255,255,0.15)',
                  border:       `1px solid rgba(255,255,255,0.3)`,
                  borderRadius: '50%',
                  width:        '5cqw',
                  height:       '5cqw',
                  fontSize:     '2.5cqw',
                  cursor:       'pointer',
                  color:        C.white,
                  display:      'flex',
                  alignItems:   'center',
                  justifyContent: 'center',
                  transition:   'all 0.2s ease',
                  fontWeight:   300,
                  flexShrink:   0,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background  = 'rgba(255,255,255,0.28)';
                  e.currentTarget.style.transform   = 'scale(1.1)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background  = 'rgba(255,255,255,0.15)';
                  e.currentTarget.style.transform   = 'scale(1)';
                }}
              >
                ×
              </button>
            </div>
          </div>

          {/* ── Task Groups ───────────────────────────────────────────────── */}
          <div style={{
            padding:       '2.5cqh 3cqw 3cqh 3cqw',
            display:       'flex',
            flexDirection: 'column',
            gap:           '3cqh',
            flex:          1,
          }}>
            {tasksGrouped.length === 0 ? (
              <div style={{ padding: '4cqh 2cqw', textAlign: 'center', color: C.caption }}>
                <div style={{ fontSize: '7cqw', marginBottom: '2cqh' }}>📋</div>
                <p style={{ fontFamily: 'Georgia, serif', fontSize: '3.5cqw', fontWeight: 700, margin: 0, color: C.primary }}>
                  No tasks yet
                </p>
                <p style={{ fontFamily: 'Graphik, sans-serif', fontSize: '2.8cqw', marginTop: '1cqh', color: C.caption }}>
                  Create tasks from suggestions to see them here
                </p>
              </div>
            ) : (
              tasksGrouped.map((group, groupIndex) => (
                <div key={group.businessGoalId || groupIndex} style={{ display: 'flex', flexDirection: 'column', gap: '2cqh' }}>

                  {/* ── Business Goal Header ────────────────────────────── */}
                  <div style={{
                    padding:      '1.5cqh 2cqw',
                    background:   C.secondary,
                    borderRadius: '10px',
                    borderLeft:   `4px solid ${C.accent}`,
                    boxShadow:    `0 2px 8px rgba(30, 112, 160, 0.15)`,
                  }}>
                    {/* H2 style */}
                    <h4 style={{
                      margin:      0,
                      fontFamily:  'Georgia, serif',
                      fontSize:    '3.5cqw',
                      fontWeight:  700,
                      color:       C.white,
                      lineHeight:  1.3,
                    }}>
                      {group.businessGoalTitle}
                    </h4>
                    {/* Caption style */}
                    <p style={{
                      margin:     '0.4cqh 0 0 0',
                      fontFamily: 'Graphik, sans-serif',
                      fontSize:   '2.4cqw',
                      color:      'rgba(255,255,255,0.82)',
                      fontWeight: 400,
                    }}>
                      {group.tasks.length} task{group.tasks.length !== 1 ? 's' : ''}
                    </p>
                  </div>

                  {/* ── Task Cards ──────────────────────────────────────── */}
                  {group.tasks.map((task, index) => {
                    const statusCfg   = getStatusConfig(task.status);
                    const taskNumber  = tasksGrouped.slice(0, groupIndex).reduce((s, g) => s + g.tasks.length, 0) + index + 1;

                    return (
                      <div
                        key={task.taskId || `${groupIndex}-${index}`}
                        style={{
                          background:   C.bgLight,
                          borderRadius: '12px',
                          padding:      '2.5cqw',
                          border:       `1px solid ${C.divider}`,
                          borderLeft:   `4px solid ${C.primary}`,
                          boxShadow:    `0 2px 12px rgba(15, 44, 83, 0.07)`,
                          transition:   'all 0.25s ease',
                          cursor:       'default',
                          position:     'relative',
                          overflow:     'hidden',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.transform  = 'translateY(-3px)';
                          e.currentTarget.style.boxShadow  = `0 8px 28px rgba(15, 44, 83, 0.13)`;
                          e.currentTarget.style.borderLeftColor = C.accent;
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.transform  = 'translateY(0)';
                          e.currentTarget.style.boxShadow  = `0 2px 12px rgba(15, 44, 83, 0.07)`;
                          e.currentTarget.style.borderLeftColor = C.primary;
                        }}
                      >
                        {/* ── Top-right actions ──────────────────────────── */}
                        <div style={{
                          position:   'absolute',
                          top:        '2cqh',
                          right:      '2cqw',
                          display:    'flex',
                          gap:        '1.5cqw',
                          alignItems: 'center',
                        }}>
                          {/* Delete */}
                          <button
                            onClick={e => {
                              e.stopPropagation();
                              if (onTaskDelete) onTaskDelete(task.taskId, taskNumber, task.title);
                            }}
                            style={{
                              width:          '4.5cqw',
                              height:         '4.5cqw',
                              borderRadius:   '50%',
                              background:     'rgba(239,68,68,0.08)',
                              border:         '1px solid rgba(239,68,68,0.35)',
                              color:          '#ef4444',
                              cursor:         'pointer',
                              display:        'flex',
                              alignItems:     'center',
                              justifyContent: 'center',
                              fontSize:       '2.6cqw',
                              transition:     'all 0.2s ease',
                              padding:        0,
                            }}
                            onMouseEnter={e => {
                              e.currentTarget.style.background    = 'rgba(239,68,68,0.18)';
                              e.currentTarget.style.transform     = 'scale(1.1)';
                              e.currentTarget.style.borderColor   = 'rgba(239,68,68,0.6)';
                            }}
                            onMouseLeave={e => {
                              e.currentTarget.style.background    = 'rgba(239,68,68,0.08)';
                              e.currentTarget.style.transform     = 'scale(1)';
                              e.currentTarget.style.borderColor   = 'rgba(239,68,68,0.35)';
                            }}
                            title="Delete task"
                          >
                            🗑️
                          </button>

                          {/* Task number badge */}
                          <div style={{
                            width:          '5cqw',
                            height:         '5cqw',
                            borderRadius:   '50%',
                            background:     C.accent,
                            color:          C.white,
                            display:        'flex',
                            alignItems:     'center',
                            justifyContent: 'center',
                            fontFamily:     'Georgia, serif',
                            fontSize:       '2.8cqw',
                            fontWeight:     700,
                          }}>
                            {taskNumber}
                          </div>
                        </div>

                        {/* ── Task Title — H2 style ──────────────────────── */}
                        <h4 style={{
                          margin:      '0 0 1cqh 0',
                          fontFamily:  'Georgia, serif',
                          fontSize:    '3.8cqw',
                          fontWeight:  700,
                          color:       C.primary,
                          paddingRight: '7cqw',
                          lineHeight:  1.4,
                        }}>
                          {task.title}
                        </h4>

                        {/* ── Description — Body style ───────────────────── */}
                        <p style={{
                          margin:     '0 0 1.5cqh 0',
                          fontFamily: 'Georgia, serif',
                          fontSize:   '2.7cqw',
                          lineHeight: 1.6,
                          color:      C.body,
                          fontWeight: 400,
                        }}>
                          {task.description}
                        </p>

                        {/* ── Recommendation Tag — Teal ──────────────────── */}
                        {task.recommendationTitle && (
                          <div style={{
                            display:      'inline-flex',
                            alignItems:   'center',
                            gap:          '0.5cqw',
                            padding:      '0.7cqh 1.4cqw',
                            background:   `rgba(35, 148, 174, 0.10)`,
                            borderRadius: '6px',
                            border:       `1px solid ${C.teal}`,
                            fontFamily:   'Graphik, sans-serif',
                            fontSize:     '2.4cqw',
                            color:        C.teal,
                            fontWeight:   600,
                            marginBottom: '1.5cqh',
                          }}>
                            💡 {task.recommendationTitle}
                          </div>
                        )}

                        {/* ── Meta Row ───────────────────────────────────── */}
                        <div style={{
                          display:      'flex',
                          gap:          '1.5cqw',
                          flexWrap:     'wrap',
                          marginTop:    '1.5cqh',
                          paddingTop:   '1.5cqh',
                          borderTop:    `1px solid ${C.divider}`,
                        }}>
                          {/* Status badge */}
                          <div style={{
                            display:        'flex',
                            alignItems:     'center',
                            gap:            '0.8cqw',
                            padding:        '0.7cqh 1.4cqw',
                            background:     `${statusCfg.color}14`,
                            borderRadius:   '6px',
                            border:         `1px solid ${statusCfg.color}50`,
                            fontFamily:     'Graphik, sans-serif',
                            fontSize:       '2.4cqw',
                            fontWeight:     600,
                            color:          statusCfg.color,
                          }}>
                            <span style={{
                              width: '1.4cqw', height: '1.4cqw',
                              borderRadius: '50%',
                              background: statusCfg.color,
                              flexShrink: 0,
                            }} />
                            {statusCfg.label}
                          </div>

                          {/* Due date badge */}
                          <div style={{
                            display:      'flex',
                            alignItems:   'center',
                            gap:          '0.8cqw',
                            padding:      '0.7cqh 1.4cqw',
                            background:   C.white,
                            borderRadius: '6px',
                            border:       `1px solid ${C.divider}`,
                            fontFamily:   'Graphik, sans-serif',
                            fontSize:     '2.4cqw',
                            fontWeight:   400,
                            color:        C.caption,
                          }}>
                            📅 {formatDate(task.dueDate)}
                          </div>

                          {/* Assignee badge */}
                          <div style={{
                            display:      'flex',
                            alignItems:   'center',
                            gap:          '0.8cqw',
                            padding:      '0.7cqh 1.4cqw',
                            background:   C.white,
                            borderRadius: '6px',
                            border:       `1px solid ${C.divider}`,
                            fontFamily:   'Graphik, sans-serif',
                            fontSize:     '2.4cqw',
                            fontWeight:   400,
                            color:        C.caption,
                          }}>
                            👤 {task.assignee}
                          </div>
                        </div>

                        {/* ── Orange accent bar at bottom ────────────────── */}
                        <div style={{
                          position:              'absolute',
                          bottom:                0,
                          left:                  0,
                          right:                 0,
                          height:                '0.5cqh',
                          background:            C.accent,
                          borderBottomLeftRadius: '12px',
                          borderBottomRightRadius:'12px',
                        }} />
                      </div>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </>
  );
};
