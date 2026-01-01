import { FC, useState } from 'react';
import { Steps, Breadcrumb } from 'antd';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Colors } from '@/styles/theme';
import { useCampaignStore } from '@/store';
import { InsightDrawer } from '@/components/InsightDrawer/InsightDrawer';
import { TemplateSelector } from '@/components/TemplatePreview/TemplateSelector';
import { ContentCustomizer } from '@/components/SchedulePage/ContentCustomizer';
import { ScheduleStep } from '@/components/SchedulePage/ScheduleStep';
import { AgentActivityPanel } from '@/components/AgentActivityPanel/AgentActivityPanel';

export const CreateCampaignPage: FC = () => {
  const navigate = useNavigate();
  const { currentStep, setCurrentStep, selectedInsight } = useCampaignStore();
  const [showAgentPanel, setShowAgentPanel] = useState(true);

  const campaignName = selectedInsight?.name || 'New Campaign';

  const steps = [
    { title: 'Select a template' },
    { title: 'Customise content' },
    { title: 'Schedule campaign' },
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <TemplateSelector onNext={() => setCurrentStep(2)} />;
      case 2:
        return (
          <ContentCustomizer
            onBack={() => setCurrentStep(1)}
            onNext={() => setCurrentStep(3)}
          />
        );
      case 3:
        return (
          <ScheduleStep
            onBack={() => setCurrentStep(2)}
          />
        );
      default:
        return <TemplateSelector onNext={() => setCurrentStep(2)} />;
    }
  };

  return (
    <PageContainer>
      <PageHeader>
        <HeaderLeft>
          <StyledBreadcrumb
            items={[
              { title: <BreadcrumbLink onClick={() => navigate('/campaigns')}>Campaigns</BreadcrumbLink> },
              { title: <BreadcrumbLink onClick={() => navigate('/campaigns/create')}>Create campaign</BreadcrumbLink> },
              { title: <BreadcrumbCurrent>{campaignName}</BreadcrumbCurrent> },
            ]}
          />
          <StyledSteps
            current={currentStep - 1}
            items={steps.map((step, index) => ({
              title: step.title,
              icon: <StepNumber $active={currentStep === index + 1} $completed={currentStep > index + 1}>{index + 1}</StepNumber>,
            }))}
          />
        </HeaderLeft>
        <HeaderRight>
          <AgentToggle
            onClick={() => setShowAgentPanel(!showAgentPanel)}
            $active={showAgentPanel}
          >
            🤖 Agent Activity
          </AgentToggle>
        </HeaderRight>
      </PageHeader>

      <PageContent>
        <MainContent $showAgentPanel={showAgentPanel}>
          {renderStepContent()}
        </MainContent>
        {showAgentPanel && (
          <AgentPanelContainer>
            <AgentActivityPanel />
          </AgentPanelContainer>
        )}
      </PageContent>

      <InsightDrawer />
    </PageContainer>
  );
};

const PageContainer = styled.div`
  height: calc(100vh - 64px);
  display: flex;
  flex-direction: column;
  background-color: ${Colors.black_20};
`;

const PageHeader = styled.div`
  padding: 16px 24px;
  border-bottom: 1px solid ${Colors.gray_100};
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

const HeaderLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const AgentToggle = styled.button<{ $active: boolean }>`
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid ${props => props.$active ? Colors.magenta : Colors.gray_100};
  background-color: ${props => props.$active ? 'rgba(234, 0, 207, 0.1)' : 'transparent'};
  color: ${props => props.$active ? Colors.magenta : Colors.white_20};
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${Colors.magenta};
    background-color: rgba(234, 0, 207, 0.1);
  }
`;

const StyledBreadcrumb = styled(Breadcrumb)`
  .ant-breadcrumb-separator {
    color: ${Colors.gray_50};
  }
`;

const BreadcrumbLink = styled.span`
  color: ${Colors.gray_90};
  cursor: pointer;

  &:hover {
    color: ${Colors.white_20};
  }
`;

const BreadcrumbCurrent = styled.span`
  color: ${Colors.white_20};
`;

const StyledSteps = styled(Steps)`
  .ant-steps-item-title {
    color: ${Colors.gray_90} !important;
    font-size: 14px;
  }

  .ant-steps-item-active .ant-steps-item-title {
    color: ${Colors.white_20} !important;
  }

  .ant-steps-item-finish .ant-steps-item-title {
    color: ${Colors.gray_90} !important;
  }

  .ant-steps-item-tail::after {
    background-color: ${Colors.gray_100} !important;
  }

  .ant-steps-item-finish .ant-steps-item-tail::after {
    background-color: ${Colors.magenta} !important;
  }
`;

const StepNumber = styled.div<{ $active: boolean; $completed: boolean }>`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  background-color: ${props => {
    if (props.$completed) return Colors.magenta;
    if (props.$active) return Colors.magenta;
    return Colors.gray_100;
  }};
  color: ${props => (props.$active || props.$completed) ? Colors.white_10 : Colors.gray_90};
`;

const PageContent = styled.div`
  flex: 1;
  display: flex;
  overflow: hidden;
`;

const MainContent = styled.div<{ $showAgentPanel: boolean }>`
  flex: 1;
  overflow: auto;
  transition: all 0.3s ease;
`;

const AgentPanelContainer = styled.div`
  width: 320px;
  border-left: 1px solid ${Colors.gray_100};
  background-color: ${Colors.black_20};
  overflow: auto;
`;

export default CreateCampaignPage;
