import { useEffect, useState, useMemo } from 'react';
import SocketService from 'src/Services/socket.service';

interface SuggestionsPanelProps {
  heygenAppear: boolean;
  currentSessionIdRef: React.MutableRefObject<string | null>;
  onRecommendationClick?: (recommendationId: string, recommendationTitle: string) => void;
}

interface SuggestionGroup {
  businessGoalId: string;
  businessGoalTitle: string;
  suggestions: any[];
}

export const SuggestionsPanel = ({ heygenAppear, currentSessionIdRef, onRecommendationClick }: SuggestionsPanelProps) => {
  // Suggestions state - now grouped by business goal
  const [suggestionsGrouped, setSuggestionsGrouped] = useState<SuggestionGroup[]>([]);
  const [suggestionsCategory, setSuggestionsCategory] = useState<string>("");
  const [isSuggestionsPanelOpen, setIsSuggestionsPanelOpen] = useState<boolean>(false);
  
  // Calculate total suggestions from all groups
  const totalSuggestions = useMemo(() => {
    return suggestionsGrouped.reduce((sum, group) => sum + group.suggestions.length, 0);
  }, [suggestionsGrouped]);

  // Socket listeners for suggestions
  useEffect(() => {
    if (!heygenAppear) return;

    const socket = SocketService.connect();

    const handleSuggestions = (data: any) => {
      // Check session match
      if (data.sessionId === currentSessionIdRef.current) {
        console.log('🎯 ========== SUGGESTIONS RECEIVED ==========');
        console.log('📋 Category:', data.category);
        console.log('📊 Total Suggestions:', data.totalSuggestions || data.suggestions?.length || 0);
        console.log('📦 Grouped by Goal:', data.groupedByGoal ? 'Yes' : 'No');
        console.log('⏰ Timestamp:', data.timestamp);
        
        // Handle grouped structure (new format)
        if (data.groupedByGoal && Array.isArray(data.groupedByGoal)) {
          console.log('\n💡 Suggestions Grouped by Business Goal:');
          data.groupedByGoal.forEach((group: any, groupIndex: number) => {
            console.log(`\n--- Goal ${groupIndex + 1}: ${group.businessGoalTitle} ---`);
            group.suggestions?.forEach((suggestion: any, index: number) => {
              console.log(`  Suggestion ${index + 1}: ${suggestion.action}`);
            });
          });
          
          setSuggestionsGrouped(data.groupedByGoal);
        } else if (data.suggestions && Array.isArray(data.suggestions)) {
          // Fallback to flat structure (backward compatibility)
          console.log('\n💡 Suggestions (Flat Structure):');
          data.suggestions.forEach((suggestion: any, index: number) => {
            console.log(`\n--- Suggestion ${index + 1} ---`);
            console.log('  Title:', suggestion.action);
            console.log('  Description:', suggestion.actionDescription);
          });
          
          // Convert flat structure to grouped structure
          const flatGroup: SuggestionGroup = {
            businessGoalId: data.suggestions[0]?.businessGoalId || 'unknown',
            businessGoalTitle: data.suggestions[0]?.businessGoalTitle || 'General Suggestions',
            suggestions: data.suggestions
          };
          setSuggestionsGrouped([flatGroup]);
        }
        
        console.log('\n🎯 ========================================\n');
        
        setSuggestionsCategory(data.category || "Suggestions");
        setIsSuggestionsPanelOpen(true); // Auto-open panel when suggestions arrive
      }
    };
    
    const handleSuggestionsRemoved = (data: any) => {
      // Check session match
      if (data.sessionId === currentSessionIdRef.current) {
        console.log('🗑️ ========== ALL SUGGESTIONS REMOVED ==========');
        console.log('⏰ Timestamp:', data.timestamp);
        console.log('🎯 ========================================\n');
        
        // Clear all suggestions from UI
        setSuggestionsGrouped([]);
        setSuggestionsCategory("");
        setIsSuggestionsPanelOpen(false);
      }
    };
    
    const handleGoalSuggestionsRemoved = (data: any) => {
      // Check session match
      if (data.sessionId === currentSessionIdRef.current) {
        console.log('🗑️ ========== GOAL-SPECIFIC SUGGESTIONS REMOVED ==========');
        console.log('📋 Goal ID:', data.businessGoalId);
        console.log('📋 Goal Title:', data.businessGoalTitle);
        console.log('🗑️ Deleted Count:', data.deletedCount);
        console.log('⏰ Timestamp:', data.timestamp);
        console.log('🎯 ========================================\n');
        
        // Remove suggestions for the specific goal from UI
        setSuggestionsGrouped((prev) => {
          const updated = prev.filter(
            (group) => group.businessGoalId !== data.businessGoalId
          );
          
          // If no suggestions left, close panel
          if (updated.length === 0) {
            setIsSuggestionsPanelOpen(false);
            setSuggestionsCategory("");
          }
          
          return updated;
        });
      }
    };
    
    socket.on('presentation-suggestions', handleSuggestions);
    socket.on('presentation-suggestions-removed', handleSuggestionsRemoved);
    socket.on('presentation-goal-suggestions-removed', handleGoalSuggestionsRemoved);
    
    return () => {
      socket.off('presentation-suggestions', handleSuggestions);
      socket.off('presentation-suggestions-removed', handleSuggestionsRemoved);
      socket.off('presentation-goal-suggestions-removed', handleGoalSuggestionsRemoved);
    };
  }, [heygenAppear, currentSessionIdRef]);

  // Don't render if HeyGen is not visible
  if (!heygenAppear) return null;

  return (
    <>
      {/* Toggle Button - Left Bottom (first in queue) */}
      {totalSuggestions > 0 && (
        <button
          onClick={() => setIsSuggestionsPanelOpen(!isSuggestionsPanelOpen)}
          style={{
            position: 'absolute',
            bottom: '20px',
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
            zIndex: 20,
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
            {isSuggestionsPanelOpen ? '✕' : '💡'}
          </span>
          <span>Suggestions ({totalSuggestions})</span>
        </button>
      )}
      
      {/* Suggestions UI - Glassmorphism Right Panel */}
      {totalSuggestions > 0 && isSuggestionsPanelOpen && (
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
          zIndex: 10,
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
                  {suggestionsCategory}
                </h3>
                <p style={{
                  margin: '0.5cqh 0 0 0',
                  fontSize: '3cqw',
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontWeight: 400
                }}>
                  {totalSuggestions} suggestion{totalSuggestions !== 1 ? 's' : ''} generated
                </p>
              </div>
              <button
                onClick={() => setIsSuggestionsPanelOpen(false)}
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
          
          {/* Suggestions List - Grouped by Business Goal */}
          <div style={{ 
            padding: '2cqh 3cqw 3cqh 3cqw',
            display: 'flex',
            flexDirection: 'column',
            gap: '3cqh'
          }}>
            {suggestionsGrouped.map((group, groupIndex) => (
              <div key={group.businessGoalId || groupIndex} style={{ display: 'flex', flexDirection: 'column', gap: '2cqh' }}>
                {/* Business Goal Header */}
                {suggestionsGrouped.length > 1 && (
                     <div style={{
                       padding: '1.5cqh 2cqw',
                       background: 'rgba(255, 255, 255, 0.2)',
                       backdropFilter: 'blur(15px)',
                       WebkitBackdropFilter: 'blur(15px)',
                       borderRadius: '12px',
                       border: '1px solid rgba(255, 255, 255, 0.3)',
                       boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)'
                     }}>
                    <h4 style={{
                      margin: 0,
                      fontSize: '3.5cqw',
                      fontWeight: 700,
                      color: '#fff',
                      letterSpacing: '0.02em'
                    }}>
                      {group.businessGoalTitle}
                    </h4>
                    <p style={{
                      margin: '0.3cqh 0 0 0',
                      fontSize: '2.5cqw',
                      color: 'rgba(255, 255, 255, 0.85)',
                      fontWeight: 400
                    }}>
                      {group.suggestions.length} suggestion{group.suggestions.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                )}
                
                {/* Suggestions for this Goal */}
                {group.suggestions.map((suggestion, index) => (
                     <div
                       key={suggestion.recommendationId || `${groupIndex}-${index}`}
                       style={{
                         background: 'rgba(255, 255, 255, 0.25)',
                         backdropFilter: 'blur(20px)',
                         WebkitBackdropFilter: 'blur(20px)',
                         borderRadius: '16px',
                         padding: '2.5cqw',
                         border: '1px solid rgba(255, 255, 255, 0.3)',
                         boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                         transition: 'all 0.3s ease',
                         cursor: 'default',
                         position: 'relative',
                         overflow: 'hidden'
                       }}
              >
                {/* Number Badge */}
                <div style={{
                  position: 'absolute',
                  top: '2cqh',
                  right: '2cqw',
                  width: '5cqw',
                  height: '5cqw',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3cqw',
                  fontWeight: 700
                }}>
                  {(suggestionsGrouped.slice(0, groupIndex).reduce((sum, g) => sum + g.suggestions.length, 0)) + index + 1}
                </div>
                
                {/* Content */}
                <h4 style={{
                  margin: '0 0 1.2cqh 0',
                  fontSize: '4cqw',
                  fontWeight: 700,
                  color: '#2c3e50',
                  paddingRight: '6cqw',
                  lineHeight: '1.4'
                }}>
                  {suggestion.action}
                </h4>
                <p style={{
                  margin: '0 0 2cqh 0',
                  fontSize: '3cqw',
                  lineHeight: '1.7',
                  color: '#555',
                  fontWeight: 400
                }}>
                  {suggestion.actionDescription}
                </p>
                
                {/* Take Action Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (suggestion.recommendationId && onRecommendationClick) {
                      console.log('🎯 [SuggestionsPanel] Take Action clicked:', {
                        recommendationId: suggestion.recommendationId,
                        title: suggestion.action
                      });
                      onRecommendationClick(suggestion.recommendationId, suggestion.action);
                    }
                  }}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '1.5cqh 3cqw',
                    fontSize: '3cqw',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '1cqw',
                    width: '100%'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                  }}
                >
                  <span>✨</span> Take Action
                </button>
                
                {/* Decorative accent */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '0.4cqh',
                  background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
                }} />
              </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

