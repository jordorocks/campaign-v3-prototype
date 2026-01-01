import { FC, useState } from 'react';
import { Button, Input, Tag, Tabs } from 'antd';
import { SearchOutlined, DesktopOutlined, MobileOutlined, StarOutlined, ThunderboltFilled } from '@ant-design/icons';
import styled from 'styled-components';
import { Colors } from '@/styles/theme';
import { useCampaignStore, EmailTemplate } from '@/store';

// Mock templates data
const mockTemplates: EmailTemplate[] = [
  {
    id: '1',
    name: 'Fresh This Week',
    description: 'Weekly specials featuring your best dishes with mouth-watering hero imagery',
    imageUrl: '',
    tags: ['weekly', 'specials', 'food'],
    category: 'promotion',
  },
  {
    id: '2',
    name: 'Happy Hour Heroes',
    description: 'Vibrant cocktail specials with eye-catching drink photography',
    imageUrl: '',
    tags: ['happy hour', 'drinks', 'cocktails', 'bar', 'specials'],
    category: 'promotion',
  },
  {
    id: '3',
    name: 'Weekend Vibes',
    description: 'Perfect for promoting weekend events and special experiences',
    imageUrl: '',
    tags: ['weekend', 'events', 'experience'],
    category: 'event',
  },
  {
    id: '4',
    name: 'Seasonal Spotlight',
    description: 'Highlight seasonal menu items and limited-time offerings',
    imageUrl: '',
    tags: ['seasonal', 'menu', 'limited'],
    category: 'seasonal',
  },
  {
    id: '5',
    name: 'VIP Rewards',
    description: 'Exclusive offers for your most loyal customers',
    imageUrl: '',
    tags: ['loyalty', 'vip', 'rewards'],
    category: 'loyalty',
  },
];

interface TemplateSelectorProps {
  onNext: () => void;
}

export const TemplateSelector: FC<TemplateSelectorProps> = ({ onNext }) => {
  const [activeTab, setActiveTab] = useState('nollie');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const {
    selectedTemplate,
    setSelectedTemplate,
    setInsightDrawerOpen,
    addToolCall,
    setAgentRunning,
    clearToolCalls,
    updateCampaign,
  } = useCampaignStore();

  const recommendedTemplates = mockTemplates.slice(0, 5);
  const allTemplates = mockTemplates;

  const filteredTemplates = searchQuery
    ? allTemplates.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : allTemplates;

  const handleSelectTemplate = (template: EmailTemplate) => {
    setSelectedTemplate(template);
  };

  const handleApplyBrand = async () => {
    if (!selectedTemplate) return;

    clearToolCalls();
    setAgentRunning(true);

    const toolCalls = [
      { name: 'get_venue_brand', delay: 300 },
      { name: 'get_link_settings', delay: 200 },
      { name: 'apply_brand_colors', delay: 400 },
      { name: 'apply_brand_fonts', delay: 300 },
      { name: 'insert_logo', delay: 250 },
      { name: 'update_social_links', delay: 200 },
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

    setAgentRunning(false);
    updateCampaign({ template: selectedTemplate });
  };

  const handleUseTemplate = () => {
    if (selectedTemplate) {
      updateCampaign({ template: selectedTemplate });
      onNext();
    }
  };

  return (
    <SelectorContainer>
      <LeftPanel>
        <TabsContainer>
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={[
              { key: 'nollie', label: 'nollie templates' },
              { key: 'saved', label: 'My saved templates' },
            ]}
          />
        </TabsContainer>

        <SectionTitle>Recommended templates ({recommendedTemplates.length})</SectionTitle>
        <TemplateGrid>
          {recommendedTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              $selected={selectedTemplate?.id === template.id}
              onClick={() => handleSelectTemplate(template)}
            >
              <TemplateImage>
                <PlaceholderIcon>📧</PlaceholderIcon>
              </TemplateImage>
              <TemplateInfo>
                <TemplateName>{template.name}</TemplateName>
                <TemplateDescription>{template.description}</TemplateDescription>
              </TemplateInfo>
            </TemplateCard>
          ))}
        </TemplateGrid>

        <SectionTitle>All templates ({allTemplates.length})</SectionTitle>
        <SearchContainer>
          <Input
            placeholder="Search templates by name, categories or keywords"
            prefix={<SearchOutlined style={{ color: Colors.gray_50 }} />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </SearchContainer>
        <TemplateGrid>
          {filteredTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              $selected={selectedTemplate?.id === template.id}
              onClick={() => handleSelectTemplate(template)}
            >
              <TemplateImage>
                <PlaceholderIcon>📧</PlaceholderIcon>
              </TemplateImage>
              <TemplateInfo>
                <TemplateName>{template.name}</TemplateName>
                <TemplateDescription>{template.description}</TemplateDescription>
              </TemplateInfo>
            </TemplateCard>
          ))}
        </TemplateGrid>
      </LeftPanel>

      <RightPanel>
        {selectedTemplate ? (
          <>
            <PreviewHeader>
              <PreviewTitle>{selectedTemplate.name}</PreviewTitle>
              <ClosePreviewButton onClick={() => setSelectedTemplate(null)}>→</ClosePreviewButton>
            </PreviewHeader>

            <TagsContainer>
              {selectedTemplate.tags.map((tag) => (
                <StyledTag key={tag}>{tag}</StyledTag>
              ))}
            </TagsContainer>

            <PreviewDescription>{selectedTemplate.description}</PreviewDescription>

            <ViewModeToggle>
              <ViewModeButton
                $active={viewMode === 'desktop'}
                onClick={() => setViewMode('desktop')}
              >
                <DesktopOutlined /> Desktop
              </ViewModeButton>
              <ViewModeButton
                $active={viewMode === 'mobile'}
                onClick={() => setViewMode('mobile')}
              >
                <MobileOutlined /> Mobile
              </ViewModeButton>
            </ViewModeToggle>

            <PreviewContainer $viewMode={viewMode}>
              <EmailPreview>
                <PreviewPlaceholder>
                  <div>Email Template Preview</div>
                  <div style={{ fontSize: 12, marginTop: 8 }}>{viewMode} view</div>
                </PreviewPlaceholder>
              </EmailPreview>
            </PreviewContainer>

            <PreviewFooter>
              <Button icon={<StarOutlined />}>Save to my templates</Button>
              <ApplyBrandButton
                icon={<ThunderboltFilled />}
                onClick={handleApplyBrand}
              >
                Apply my brand
              </ApplyBrandButton>
              <UseTemplateButton type="primary" onClick={handleUseTemplate}>
                Use template
              </UseTemplateButton>
            </PreviewFooter>
          </>
        ) : (
          <EmptyPreview>
            <EmptyIcon>📬</EmptyIcon>
            <EmptyText>Select a template to preview</EmptyText>
          </EmptyPreview>
        )}
      </RightPanel>

      {/* Floating action to open insight drawer */}
      <FloatingAction onClick={() => setInsightDrawerOpen(true)}>
        <ThunderboltFilled /> AI Suggestions
      </FloatingAction>
    </SelectorContainer>
  );
};

const SelectorContainer = styled.div`
  display: flex;
  height: 100%;
  position: relative;
`;

const LeftPanel = styled.div`
  flex: 1;
  padding: 24px;
  overflow: auto;
  border-right: 1px solid ${Colors.gray_100};
`;

const TabsContainer = styled.div`
  margin-bottom: 24px;

  .ant-tabs-nav {
    margin-bottom: 0;
  }

  .ant-tabs-tab {
    color: ${Colors.gray_90};

    &.ant-tabs-tab-active .ant-tabs-tab-btn {
      color: ${Colors.white_20};
    }
  }

  .ant-tabs-ink-bar {
    background-color: ${Colors.magenta};
  }
`;

const SectionTitle = styled.h3`
  font-size: 14px;
  font-weight: 600;
  color: ${Colors.white_20};
  margin: 0 0 16px 0;
`;

const SearchContainer = styled.div`
  margin-bottom: 16px;

  .ant-input-affix-wrapper {
    background-color: ${Colors.gray_60};
    border-color: ${Colors.gray_100};

    input {
      background-color: transparent;
      color: ${Colors.white_20};

      &::placeholder {
        color: ${Colors.gray_50};
      }
    }
  }
`;

const TemplateGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 32px;
`;

const TemplateCard = styled.div<{ $selected: boolean }>`
  background-color: ${Colors.gray_60};
  border: 2px solid ${props => props.$selected ? Colors.magenta : Colors.gray_100};
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${props => props.$selected ? Colors.magenta : Colors.gray_80};
  }
`;

const TemplateImage = styled.div`
  height: 150px;
  background-color: ${Colors.gray_100};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PlaceholderIcon = styled.div`
  font-size: 48px;
  opacity: 0.5;
`;

const TemplateInfo = styled.div`
  padding: 16px;
`;

const TemplateName = styled.h4`
  margin: 0 0 8px 0;
  font-size: 14px;
  font-weight: 600;
  color: ${Colors.white_20};
`;

const TemplateDescription = styled.p`
  margin: 0;
  font-size: 12px;
  color: ${Colors.gray_90};
  line-height: 1.4;
`;

const RightPanel = styled.div`
  width: 480px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  background-color: ${Colors.black_20};
`;

const PreviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const PreviewTitle = styled.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: ${Colors.white_20};
`;

const ClosePreviewButton = styled.button`
  background: none;
  border: none;
  font-size: 20px;
  color: ${Colors.gray_90};
  cursor: pointer;

  &:hover {
    color: ${Colors.white_20};
  }
`;

const TagsContainer = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 16px;
`;

const StyledTag = styled(Tag)`
  margin: 0;
  background-color: ${Colors.gray_100};
  border: 1px solid ${Colors.gray_80};
  color: ${Colors.white_20};
  border-radius: 16px;
  padding: 4px 12px;
`;

const PreviewDescription = styled.p`
  margin: 0 0 20px 0;
  font-size: 14px;
  color: ${Colors.gray_90};
  line-height: 1.5;
`;

const ViewModeToggle = styled.div`
  display: flex;
  background-color: ${Colors.gray_60};
  border-radius: 8px;
  padding: 4px;
  margin-bottom: 20px;
  width: fit-content;
`;

const ViewModeButton = styled.button<{ $active: boolean }>`
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  background-color: ${props => props.$active ? Colors.gray_100 : 'transparent'};
  color: ${props => props.$active ? Colors.white_20 : Colors.gray_90};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  transition: all 0.2s ease;

  &:hover {
    color: ${Colors.white_20};
  }
`;

const PreviewContainer = styled.div<{ $viewMode: 'desktop' | 'mobile' }>`
  flex: 1;
  display: flex;
  justify-content: center;
  overflow: auto;
  background-color: ${Colors.gray_60};
  border-radius: 8px;
  padding: 20px;
`;

const EmailPreview = styled.div`
  width: 100%;
  max-width: 400px;
  background-color: white;
  border-radius: 4px;
  min-height: 500px;
`;

const PreviewPlaceholder = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: ${Colors.gray_50};
  padding: 40px;
  text-align: center;
`;

const PreviewFooter = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid ${Colors.gray_100};
`;

const ApplyBrandButton = styled(Button)`
  background-color: transparent !important;
  border-color: ${Colors.magenta} !important;
  color: ${Colors.magenta} !important;

  &:hover {
    background-color: rgba(234, 0, 207, 0.1) !important;
  }
`;

const UseTemplateButton = styled(Button)`
  background-color: ${Colors.magenta} !important;
  border-color: ${Colors.magenta} !important;

  &:hover {
    background-color: #ff1ad9 !important;
    border-color: #ff1ad9 !important;
  }
`;

const EmptyPreview = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const EmptyIcon = styled.div`
  font-size: 64px;
  margin-bottom: 16px;
  opacity: 0.5;
`;

const EmptyText = styled.div`
  font-size: 16px;
  color: ${Colors.gray_90};
`;

const FloatingAction = styled.button`
  position: fixed;
  bottom: 24px;
  right: 360px;
  padding: 12px 20px;
  background-color: ${Colors.magenta};
  border: none;
  border-radius: 24px;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 12px rgba(234, 0, 207, 0.3);
  transition: all 0.2s ease;

  &:hover {
    background-color: #ff1ad9;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(234, 0, 207, 0.4);
  }
`;

export default TemplateSelector;
