import { useEffect, useState } from 'react';
import SocketService from 'src/Services/socket.service';

interface BusinessGoal {
  id: string;
  number: number;
  title: string;
  description: string;
}

interface BusinessGoalsPanelProps {
  heygenAppear: boolean;
  currentSessionIdRef: React.MutableRefObject<string | null>;
  onGoalSelect?: (goalId: string, goalTitle: string, goalNumber: number) => void;
}

export const BusinessGoalsPanel = ({ 
  heygenAppear, 
  currentSessionIdRef,
  onGoalSelect 
}: BusinessGoalsPanelProps) => {
  // Business goals state
  const [businessGoals, setBusinessGoals] = useState<BusinessGoal[]>([]);
  const [isBusinessGoalsPanelOpen, setIsBusinessGoalsPanelOpen] = useState<boolean>(false);

  // Socket listeners for business goals
  useEffect(() => {
    if (!heygenAppear) return;

    const socket = SocketService.connect();

    const handleBusinessGoals = (data: any) => {
      // Check session match
      if (data.sessionId === currentSessionIdRef.current) {
        console.log('🎯 ========== BUSINESS GOALS RECEIVED ==========');
        console.log('📊 Total Goals:', data.totalGoals);
        console.log('⏰ Timestamp:', data.timestamp);
        console.log('\n💼 Business Goals Details:');
        data.goals?.forEach((goal: any, index: number) => {
          console.log(`\n--- Goal ${goal.number} ---`);
          console.log('  ID:', goal.id);
          console.log('  Title:', goal.title);
          console.log('  Description:', goal.description);
        });
        console.log('\n🎯 ========================================\n');
        
        // Update state to show business goals in UI
        setBusinessGoals(data.goals || []);
        setIsBusinessGoalsPanelOpen(true); // Auto-open panel when goals arrive
      }
    };
    
    socket.on('presentation-business-goals', handleBusinessGoals);
    
    return () => {
      socket.off('presentation-business-goals', handleBusinessGoals);
    };
  }, [heygenAppear, currentSessionIdRef]);

  const handleGoalClick = (goal: BusinessGoal) => {
    console.log('🎯 [BusinessGoalsPanel] User clicked on goal:', goal);
    
    // Close the panel
    setIsBusinessGoalsPanelOpen(false);
    
    // Trigger callback to parent component
    if (onGoalSelect) {
      onGoalSelect(goal.id, goal.title, goal.number);
    }
  };

  // Don't render if HeyGen is not visible
  if (!heygenAppear) return null;

  return (
    <>
      {/* Toggle Button - Left Bottom (second in queue, above suggestions button) */}
      {businessGoals.length > 0 && (
        <button
          onClick={() => setIsBusinessGoalsPanelOpen(!isBusinessGoalsPanelOpen)}
          style={{
            position: 'absolute',
            bottom: '80px', // Above suggestions button
            left: '20px',
            padding: '12px 20px',
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '16px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            zIndex: 19, // Below suggestions button (zIndex: 20)
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            transition: 'all 0.3s ease',
            minWidth: '180px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
          }}
        >
          <span style={{ fontSize: '16px' }}>
            {isBusinessGoalsPanelOpen ? '✕' : '🎯'}
          </span>
          <span>Business Goals ({businessGoals.length})</span>
        </button>
      )}
      
      {/* Business Goals UI - Glassmorphism Panel */}
      {businessGoals.length > 0 && isBusinessGoalsPanelOpen && (
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: '35%',
          containerType: 'size',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          borderLeft: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.1)',
          overflowY: 'auto',
          overflowX: 'hidden',
          zIndex: 9, // Below suggestions panel (zIndex: 10)
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* Header */}
          <div style={{
            padding: '3cqh 3cqw',
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
            position: 'sticky',
            top: 0,
            zIndex: 1
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <h3 style={{
                  margin: 0,
                  fontSize: '4cqw',
                  fontWeight: 700,
                  color: '#fff',
                  letterSpacing: '0.05em'
                }}>
                  Select Business Goal
                </h3>
                <p style={{
                  margin: '0.5cqh 0 0 0',
                  fontSize: '3cqw',
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontWeight: 400
                }}>
                  {businessGoals.length} goal{businessGoals.length !== 1 ? 's' : ''} available • Click to generate suggestions
                </p>
              </div>
              <button
                onClick={() => setIsBusinessGoalsPanelOpen(false)}
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '4cqw',
                  height: '4cqw',
                  fontSize: '2cqw',
                  cursor: 'pointer',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                  fontWeight: 300
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                  e.currentTarget.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                ×
              </button>
            </div>
          </div>
          
          {/* Business Goals List */}
          <div style={{ 
            padding: '2cqh 3cqw 3cqh 3cqw',
            display: 'flex',
            flexDirection: 'column',
            gap: '2cqh'
          }}>
            {businessGoals.map((goal, index) => (
             <div
               key={goal.id || index}
               onClick={() => handleGoalClick(goal)}
               style={{
                 background: 'rgba(255, 255, 255, 0.25)',
                 backdropFilter: 'blur(20px)',
                 WebkitBackdropFilter: 'blur(20px)',
                 borderRadius: '16px',
                 padding: '2.5cqw',
                 border: '1px solid rgba(255, 255, 255, 0.3)',
                 boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                 transition: 'all 0.3s ease',
                 cursor: 'pointer', // Clickable
                 position: 'relative',
                 overflow: 'hidden'
               }}
               onMouseEnter={(e) => {
                 e.currentTarget.style.transform = 'translateY(-4px)';
                 e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.12)';
                 e.currentTarget.style.background = 'rgba(255, 255, 255, 0.35)';
               }}
               onMouseLeave={(e) => {
                 e.currentTarget.style.transform = 'translateY(0)';
                 e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.08)';
                 e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
               }}
              >
                {/* Number Badge */}
                <div style={{
                  position: 'absolute',
                  top: '2cqh',
                  right: '2cqw',
                  width: '5cqw',
                  height: '5cqw',
                  borderRadius: '8px', // Rounded square badge
                  background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)', // Professional blue gradient
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3cqw',
                  fontWeight: 700,
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                }}>
                  {goal.number}
                </div>
                
                {/* Content */}
                <h4 style={{
                  margin: '0 0 1.2cqh 0',
                  fontSize: '4cqw',
                  fontWeight: 700,
                  color: '#1e3a8a', // Dark blue for title
                  paddingRight: '6cqw',
                  lineHeight: '1.4'
                }}>
                  {goal.title}
                </h4>
                <p style={{
                  margin: 0,
                  fontSize: '3cqw',
                  lineHeight: '1.7',
                  color: '#334155', // Darker gray for description
                  fontWeight: 400
                }}>
                  {goal.description && goal.description.length > 150 
                    ? goal.description.substring(0, 150) + '...' 
                    : goal.description}
                </p>
                
                {/* Decorative accent */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '0.4cqh',
                  background: 'linear-gradient(90deg, #1e3a8a 0%, #3b82f6 100%)'
                }} />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

