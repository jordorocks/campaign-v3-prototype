import { FC, useEffect, useState } from 'react';
import { Drawer, Button, Tag, Spin } from 'antd';
import { CloseOutlined, ThunderboltFilled, LoadingOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { Colors } from '@/styles/theme';
import { useCampaignStore, CampaignInsight } from '@/store';
import { fetchInsights, createCampaign } from '@/services/api';

export const InsightDrawer: FC = () => {
  const {
    isInsightDrawerOpen,
    setInsightDrawerOpen,
    selectedInsight,
    setSelectedInsight,
    updateCampaign,
    addToolCall,
    setAgentRunning,
    clearToolCalls,
    apiKey,
  } = useCampaignStore();

  const [insights, setInsights] = useState<CampaignInsight[]>([]);
  const [loading, setLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  // Fetch insights from API when drawer opens
  useEffect(() => {
    if (isInsightDrawerOpen) {
      setLoading(true);
      fetchInsights()
        .then((data) => {
          setInsights(data as CampaignInsight[]);
        })
        .catch((err) => {
          console.error('Failed to fetch insights:', err);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [isInsightDrawerOpen]);

  const handleSelectInsight = (insight: CampaignInsight) => {
    setSelectedInsight(insight);
  };

  const handleUseInsight = () => {
    if (selectedInsight) {
      updateCampaign({ insight: selectedInsight });
      setInsightDrawerOpen(false);
    }
  };

  const handleCreateForMe = async () => {
    if (!selectedInsight) return;

    // Clear previous tool calls and start agent
    clearToolCalls();
    setAgentRunning(true);
    setIsCreating(true);

    try {
      // Call the real API if we have an API key, otherwise simulate
      if (apiKey) {
        const response = await createCampaign(selectedInsight.id, 'autumn-orchard', apiKey);

        if (response.success) {
          // Add tool calls from the response
          response.toolCalls.forEach((tc) => {
            addToolCall(tc);
          });

          updateCampaign({
            insight: selectedInsight,
            subject: response.result?.subject,
            previewText: response.result?.previewText,
          });
        } else {
          console.error('Campaign creation failed:', response.error);
        }
      } else {
        // Simulate tool calls for demo (no API key)
        const toolCalls = [
          { name: 'get_venue_context', delay: 400 },
          { name: 'get_venue_brand', delay: 300 },
          { name: 'get_link_settings', delay: 200 },
          { name: 'get_campaign_insight', delay: 350 },
          { name: 'search_templates', delay: 500 },
          { name: 'select_best_template', delay: 250 },
          { name: 'generate_email_subject', delay: 600 },
          { name: 'generate_email_content', delay: 800 },
          { name: 'apply_brand_colors', delay: 300 },
          { name: 'apply_brand_fonts', delay: 200 },
          { name: 'validate_stripo_html', delay: 150 },
        ];

        for (let i = 0; i < toolCalls.length; i++) {
          const tc = toolCalls[i];
          const id = `tc_${Date.now()}_${i}`;

          addToolCall({
            id,
            name: tc.name,
            status: 'running',
            timestamp: Date.now(),
          });

          await new Promise(resolve => setTimeout(resolve, tc.delay));

          useCampaignStore.getState().updateToolCall(id, {
            status: 'completed',
            duration: tc.delay + Math.floor(Math.random() * 100),
          });
        }

        updateCampaign({
          insight: selectedInsight,
          subject: 'Autumn flavours are calling - Reserve your table today',
          previewText: 'Experience the best of the season with our new autumn menu',
        });
      }
    } catch (error) {
      console.error('Error creating campaign:', error);
    } finally {
      setAgentRunning(false);
      setIsCreating(false);
      setInsightDrawerOpen(false);
    }
  };

  return (
    <StyledDrawer
      title={null}
      placement="right"
      width={480}
      open={isInsightDrawerOpen}
      onClose={() => setInsightDrawerOpen(false)}
      closable={false}
      mask={true}
      maskClosable={true}
    >
      <DrawerHeader>
        <DrawerTitle>AI-powered suggestions</DrawerTitle>
        <CloseButton onClick={() => setInsightDrawerOpen(false)}>
          <CloseOutlined />
        </CloseButton>
      </DrawerHeader>

      <DrawerContent>
        {loading ? (
          <LoadingContainer>
            <Spin indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} />
            <LoadingText>Loading insights...</LoadingText>
          </LoadingContainer>
        ) : (
          <InsightsList>
            {insights.map((insight) => (
              <InsightCard
                key={insight.id}
                $selected={selectedInsight?.id === insight.id}
                onClick={() => handleSelectInsight(insight)}
              >
                <InsightHeader>
                  <InsightName>{insight.name}</InsightName>
                  {insight.timing && <InsightTiming>{insight.timing}</InsightTiming>}
                </InsightHeader>
                <InsightDescription>{insight.description}</InsightDescription>
                <InsightTags>
                  {insight.tags?.map((tag) => (
                    <StyledTag key={tag}>{tag}</StyledTag>
                  ))}
                </InsightTags>
              </InsightCard>
            ))}
          </InsightsList>
        )}
      </DrawerContent>

      <DrawerFooter>
        <FooterButtons>
          <Button
            onClick={handleUseInsight}
            disabled={!selectedInsight || isCreating}
          >
            Next: choose a template
          </Button>
          <CreateButton
            type="primary"
            onClick={handleCreateForMe}
            disabled={!selectedInsight || isCreating}
            loading={isCreating}
            icon={!isCreating && <ThunderboltFilled />}
          >
            {isCreating ? 'Creating...' : 'Create it for me'}
          </CreateButton>
        </FooterButtons>
      </DrawerFooter>
    </StyledDrawer>
  );
};

const StyledDrawer = styled(Drawer)`
  .ant-drawer-body {
    padding: 0;
    display: flex;
    flex-direction: column;
    background-color: ${Colors.black_20};
  }
`;

const DrawerHeader = styled.div`
  padding: 20px 24px;
  border-bottom: 1px solid ${Colors.gray_100};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const DrawerTitle = styled.h2`
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: ${Colors.white_20};
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: ${Colors.gray_90};
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;

  &:hover {
    color: ${Colors.white_20};
    background-color: ${Colors.gray_230};
  }
`;

const DrawerContent = styled.div`
  flex: 1;
  overflow: auto;
  padding: 24px;
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  gap: 16px;
`;

const LoadingText = styled.p`
  color: ${Colors.gray_90};
  font-size: 14px;
  margin: 0;
`;

const InsightsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const InsightCard = styled.div<{ $selected: boolean }>`
  padding: 20px;
  background-color: ${Colors.gray_60};
  border: 2px solid ${props => props.$selected ? Colors.magenta : Colors.gray_100};
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${props => props.$selected ? Colors.magenta : Colors.gray_80};
    background-color: ${Colors.gray_230};
  }
`;

const InsightHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
`;

const InsightName = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: ${Colors.white_20};
`;

const InsightTiming = styled.div`
  font-size: 12px;
  color: ${Colors.magenta};
  background-color: rgba(234, 0, 207, 0.1);
  padding: 4px 8px;
  border-radius: 4px;
`;

const InsightDescription = styled.p`
  margin: 0 0 16px 0;
  font-size: 14px;
  color: ${Colors.gray_90};
  line-height: 1.5;
`;

const InsightTags = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const StyledTag = styled(Tag)`
  margin: 0;
  background-color: ${Colors.gray_100};
  border: none;
  color: ${Colors.white_20};
  border-radius: 4px;
  font-size: 12px;
`;

const DrawerFooter = styled.div`
  padding: 20px 24px;
  border-top: 1px solid ${Colors.gray_100};
`;

const FooterButtons = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
`;

const CreateButton = styled(Button)`
  background-color: ${Colors.magenta} !important;
  border-color: ${Colors.magenta} !important;

  &:hover {
    background-color: #ff1ad9 !important;
    border-color: #ff1ad9 !important;
  }

  &:disabled {
    background-color: ${Colors.gray_100} !important;
    border-color: ${Colors.gray_100} !important;
    color: ${Colors.gray_50} !important;
  }
`;

export default InsightDrawer;
