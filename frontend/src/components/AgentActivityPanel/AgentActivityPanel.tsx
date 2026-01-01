import { FC } from 'react';
import styled from 'styled-components';
import { Colors } from '@/styles/theme';
import { useCampaignStore, ToolCall } from '@/store';
import { CheckCircleFilled, LoadingOutlined, CloseCircleFilled } from '@ant-design/icons';

export const AgentActivityPanel: FC = () => {
  const { agentToolCalls, isAgentRunning } = useCampaignStore();

  const getStatusIcon = (status: ToolCall['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircleFilled style={{ color: Colors.green_70 }} />;
      case 'running':
        return <LoadingOutlined style={{ color: Colors.magenta }} spin />;
      case 'error':
        return <CloseCircleFilled style={{ color: Colors.red_10 }} />;
      default:
        return <PendingDot />;
    }
  };

  const formatDuration = (ms?: number) => {
    if (!ms) return '';
    return `${ms}ms`;
  };

  return (
    <PanelContainer>
      <PanelHeader>
        <PanelTitle>Agent Activity</PanelTitle>
        {isAgentRunning && (
          <RunningIndicator>
            <LoadingOutlined spin /> Running
          </RunningIndicator>
        )}
      </PanelHeader>
      <PanelContent>
        {agentToolCalls.length === 0 ? (
          <EmptyState>
            <EmptyIcon>🤖</EmptyIcon>
            <EmptyText>Agent activity will appear here</EmptyText>
            <EmptySubtext>
              When you click "Create it for me" or "Apply my brand",
              you'll see the AI tools being called in real-time.
            </EmptySubtext>
          </EmptyState>
        ) : (
          <ToolCallsList>
            {agentToolCalls.map((toolCall) => (
              <ToolCallItem key={toolCall.id}>
                <ToolCallStatus>
                  {getStatusIcon(toolCall.status)}
                </ToolCallStatus>
                <ToolCallInfo>
                  <ToolCallName>{toolCall.name}</ToolCallName>
                  {toolCall.duration && (
                    <ToolCallDuration>
                      {formatDuration(toolCall.duration)}
                    </ToolCallDuration>
                  )}
                </ToolCallInfo>
              </ToolCallItem>
            ))}
          </ToolCallsList>
        )}
      </PanelContent>
      <PanelFooter>
        <FooterText>
          This panel shows real-time agent tool execution for the dev team.
        </FooterText>
      </PanelFooter>
    </PanelContainer>
  );
};

const PanelContainer = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
`;

const PanelHeader = styled.div`
  padding: 16px;
  border-bottom: 1px solid ${Colors.gray_100};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const PanelTitle = styled.h3`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: ${Colors.white_20};
`;

const RunningIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: ${Colors.magenta};
`;

const PanelContent = styled.div`
  flex: 1;
  overflow: auto;
  padding: 16px;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  padding: 24px;
`;

const EmptyIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.5;
`;

const EmptyText = styled.div`
  font-size: 14px;
  color: ${Colors.white_20};
  margin-bottom: 8px;
`;

const EmptySubtext = styled.div`
  font-size: 12px;
  color: ${Colors.gray_90};
  max-width: 200px;
`;

const ToolCallsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ToolCallItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background-color: ${Colors.gray_60};
  border-radius: 8px;
  border: 1px solid ${Colors.gray_100};
`;

const ToolCallStatus = styled.div`
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PendingDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${Colors.gray_50};
`;

const ToolCallInfo = styled.div`
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ToolCallName = styled.div`
  font-size: 13px;
  color: ${Colors.white_20};
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', monospace;
`;

const ToolCallDuration = styled.div`
  font-size: 11px;
  color: ${Colors.gray_90};
`;

const PanelFooter = styled.div`
  padding: 12px 16px;
  border-top: 1px solid ${Colors.gray_100};
`;

const FooterText = styled.div`
  font-size: 11px;
  color: ${Colors.gray_50};
  text-align: center;
`;

export default AgentActivityPanel;
