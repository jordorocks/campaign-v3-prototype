import { FC, useState } from 'react';
import { Button, Input } from 'antd';
import { DesktopOutlined, MobileOutlined, ThunderboltFilled, ArrowLeftOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { Colors } from '@/styles/theme';
import { useCampaignStore } from '@/store';

const { TextArea } = Input;

interface ContentCustomizerProps {
  onBack: () => void;
  onNext: () => void;
}

export const ContentCustomizer: FC<ContentCustomizerProps> = ({ onBack, onNext }) => {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [subject, setSubject] = useState('Lorem ipsum dolor sit amet');
  const [previewText, setPreviewText] = useState('Lorem ipsum dolor sit amet, consetcteur adipiscing elit. Lorem consetcteur elit.');
  const [remixPrompt, setRemixPrompt] = useState('');
  const {
    currentCampaign,
    updateCampaign,
    addToolCall,
    setAgentRunning,
    clearToolCalls,
  } = useCampaignStore();

  const handleGenerateWithAI = async () => {
    clearToolCalls();
    setAgentRunning(true);

    const toolCalls = [
      { name: 'get_venue_context', delay: 300 },
      { name: 'get_campaign_insight', delay: 350 },
      { name: 'generate_email_subject', delay: 500 },
      { name: 'generate_preview_text', delay: 400 },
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
    setSubject('Autumn flavours are calling - reserve your table today!');
    setPreviewText('Fresh seasonal dishes crafted with locally-sourced ingredients. Book now for an unforgettable dining experience.');
  };

  const handleRemix = async () => {
    if (!remixPrompt) return;

    clearToolCalls();
    setAgentRunning(true);

    const toolCalls = [
      { name: 'sanitize_user_prompt', delay: 100 },
      { name: 'get_current_content', delay: 150 },
      { name: 'remix_email_content', delay: 600 },
      { name: 'validate_changes', delay: 200 },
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
    setRemixPrompt('');
  };

  const handleContinue = () => {
    updateCampaign({ subject, previewText });
    onNext();
  };

  return (
    <Container>
      <LeftPanel>
        <BackButton onClick={onBack}>
          <ArrowLeftOutlined /> Back
        </BackButton>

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
          <EmailPreview $viewMode={viewMode}>
            <PreviewHeader>
              <PreviewLogo>N</PreviewLogo>
            </PreviewHeader>
            <PreviewHeroImage>
              <PlaceholderImage>🍂</PlaceholderImage>
            </PreviewHeroImage>
            <PreviewContent>
              <PreviewHeadline>Autumn Flavours</PreviewHeadline>
              <PreviewBody>
                Experience the best of the season with our new autumn menu featuring
                locally-sourced ingredients and warming dishes.
              </PreviewBody>
              <PreviewCTA>Book Your Table</PreviewCTA>
            </PreviewContent>
            <PreviewFooterContent>
              <FooterLinks>
                <FooterLink>Menu</FooterLink>
                <FooterLink>Location</FooterLink>
                <FooterLink>Contact</FooterLink>
              </FooterLinks>
            </PreviewFooterContent>
          </EmailPreview>
        </PreviewContainer>
      </LeftPanel>

      <RightPanel>
        <SectionHeader>
          <SectionTitle>SUBJECT & PREVIEW</SectionTitle>
          <GenerateButton onClick={handleGenerateWithAI}>
            <ThunderboltFilled /> Generate with AI
          </GenerateButton>
        </SectionHeader>

        <FormGroup>
          <Label>Subject line (60 characters recommended)</Label>
          <CharCount>{subject.length}/70</CharCount>
          <StyledInput
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter email subject"
            maxLength={70}
          />
        </FormGroup>

        <FormGroup>
          <Label>Preview text</Label>
          <CharCount>{previewText.length}/130</CharCount>
          <StyledTextArea
            value={previewText}
            onChange={(e) => setPreviewText(e.target.value)}
            placeholder="Enter preview text"
            maxLength={130}
            rows={3}
          />
        </FormGroup>

        <RemixSection>
          <RemixTitle>
            <ThunderboltFilled style={{ color: Colors.magenta }} /> Remix with AI
          </RemixTitle>
          <RemixDescription>
            Describe what changes you'd like to make to the email content
          </RemixDescription>
          <StyledTextArea
            value={remixPrompt}
            onChange={(e) => setRemixPrompt(e.target.value)}
            placeholder="e.g., Make it more casual, add urgency, mention happy hour..."
            rows={3}
          />
          <QuickSuggestions>
            <QuickSuggestion onClick={() => setRemixPrompt('Make it shorter and more punchy')}>
              Make shorter
            </QuickSuggestion>
            <QuickSuggestion onClick={() => setRemixPrompt('Use a more casual, friendly tone')}>
              More casual
            </QuickSuggestion>
            <QuickSuggestion onClick={() => setRemixPrompt('Add urgency with limited-time language')}>
              Add urgency
            </QuickSuggestion>
          </QuickSuggestions>
          <RemixButton
            onClick={handleRemix}
            disabled={!remixPrompt}
          >
            Apply Remix
          </RemixButton>
        </RemixSection>

        <FooterActions>
          <Button onClick={onBack}>Back</Button>
          <ContinueButton type="primary" onClick={handleContinue}>
            Continue to Schedule
          </ContinueButton>
        </FooterActions>
      </RightPanel>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  height: 100%;
`;

const LeftPanel = styled.div`
  flex: 1;
  padding: 24px;
  display: flex;
  flex-direction: column;
  border-right: 1px solid ${Colors.gray_100};
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: none;
  border: 1px solid ${Colors.gray_100};
  border-radius: 8px;
  color: ${Colors.white_20};
  cursor: pointer;
  font-size: 14px;
  width: fit-content;
  margin-bottom: 20px;

  &:hover {
    border-color: ${Colors.gray_80};
    background-color: ${Colors.gray_230};
  }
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
`;

const PreviewContainer = styled.div<{ $viewMode: 'desktop' | 'mobile' }>`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  overflow: auto;
  background-color: ${Colors.gray_60};
  border-radius: 8px;
  padding: 24px;
`;

const EmailPreview = styled.div<{ $viewMode: 'desktop' | 'mobile' }>`
  width: ${props => props.$viewMode === 'mobile' ? '320px' : '500px'};
  background-color: white;
  border-radius: 4px;
  overflow: hidden;
  transition: width 0.3s ease;
`;

const PreviewHeader = styled.div`
  padding: 16px;
  background-color: #2e343d;
  display: flex;
  justify-content: center;
`;

const PreviewLogo = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, ${Colors.magenta} 0%, #8b00ff 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 20px;
  color: white;
`;

const PreviewHeroImage = styled.div`
  height: 200px;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PlaceholderImage = styled.div`
  font-size: 64px;
`;

const PreviewContent = styled.div`
  padding: 32px 24px;
  text-align: center;
`;

const PreviewHeadline = styled.h2`
  margin: 0 0 16px 0;
  font-size: 24px;
  color: #1a1a1a;
`;

const PreviewBody = styled.p`
  margin: 0 0 24px 0;
  font-size: 14px;
  color: #666;
  line-height: 1.6;
`;

const PreviewCTA = styled.button`
  padding: 12px 32px;
  background-color: ${Colors.magenta};
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
`;

const PreviewFooterContent = styled.div`
  padding: 24px;
  background-color: #f5f5f5;
  text-align: center;
`;

const FooterLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 24px;
`;

const FooterLink = styled.span`
  font-size: 12px;
  color: #666;
`;

const RightPanel = styled.div`
  width: 400px;
  padding: 24px;
  overflow: auto;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const SectionTitle = styled.h3`
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  color: ${Colors.gray_90};
  letter-spacing: 0.5px;
`;

const GenerateButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background-color: transparent;
  border: 1px solid ${Colors.magenta};
  border-radius: 4px;
  color: ${Colors.magenta};
  cursor: pointer;
  font-size: 12px;

  &:hover {
    background-color: rgba(234, 0, 207, 0.1);
  }
`;

const FormGroup = styled.div`
  margin-bottom: 24px;
  position: relative;
`;

const Label = styled.label`
  display: block;
  font-size: 13px;
  color: ${Colors.white_20};
  margin-bottom: 8px;
`;

const CharCount = styled.span`
  position: absolute;
  top: 0;
  right: 0;
  font-size: 12px;
  color: ${Colors.gray_90};
`;

const StyledInput = styled(Input)`
  background-color: ${Colors.gray_60} !important;
  border-color: ${Colors.gray_100} !important;
  color: ${Colors.white_20} !important;

  &::placeholder {
    color: ${Colors.gray_50};
  }
`;

const StyledTextArea = styled(TextArea)`
  background-color: ${Colors.gray_60} !important;
  border-color: ${Colors.gray_100} !important;
  color: ${Colors.white_20} !important;
  resize: none;

  &::placeholder {
    color: ${Colors.gray_50};
  }
`;

const RemixSection = styled.div`
  padding: 20px;
  background-color: ${Colors.gray_60};
  border-radius: 8px;
  border: 1px solid ${Colors.gray_100};
  margin-bottom: 24px;
`;

const RemixTitle = styled.h4`
  margin: 0 0 8px 0;
  font-size: 14px;
  font-weight: 600;
  color: ${Colors.white_20};
  display: flex;
  align-items: center;
  gap: 8px;
`;

const RemixDescription = styled.p`
  margin: 0 0 16px 0;
  font-size: 12px;
  color: ${Colors.gray_90};
`;

const QuickSuggestions = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 12px 0;
`;

const QuickSuggestion = styled.button`
  padding: 6px 12px;
  background-color: ${Colors.gray_100};
  border: none;
  border-radius: 16px;
  color: ${Colors.white_20};
  font-size: 12px;
  cursor: pointer;

  &:hover {
    background-color: ${Colors.gray_230};
  }
`;

const RemixButton = styled(Button)`
  width: 100%;
  margin-top: 12px;
  background-color: transparent !important;
  border-color: ${Colors.magenta} !important;
  color: ${Colors.magenta} !important;

  &:hover:not(:disabled) {
    background-color: rgba(234, 0, 207, 0.1) !important;
  }

  &:disabled {
    border-color: ${Colors.gray_100} !important;
    color: ${Colors.gray_50} !important;
  }
`;

const FooterActions = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
`;

const ContinueButton = styled(Button)`
  background-color: ${Colors.magenta} !important;
  border-color: ${Colors.magenta} !important;

  &:hover {
    background-color: #ff1ad9 !important;
    border-color: #ff1ad9 !important;
  }
`;

export default ContentCustomizer;
