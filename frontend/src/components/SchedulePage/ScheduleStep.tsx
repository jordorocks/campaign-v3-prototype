import { FC, useState } from 'react';
import { Button, Input, DatePicker, TimePicker, Switch, Tag, Progress } from 'antd';
import { DesktopOutlined, MobileOutlined, ArrowLeftOutlined, CalendarOutlined, ClockCircleOutlined, SendOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { Colors } from '@/styles/theme';
import { useCampaignStore } from '@/store';
import dayjs from 'dayjs';

interface ScheduleStepProps {
  onBack: () => void;
}

export const ScheduleStep: FC<ScheduleStepProps> = ({ onBack }) => {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [sendOption, setSendOption] = useState<'now' | 'schedule'>('schedule');
  const [sendDate, setSendDate] = useState(dayjs());
  const [sendTime, setSendTime] = useState(dayjs().hour(9).minute(0));
  const [isRecurring, setIsRecurring] = useState(false);
  const { currentCampaign } = useCampaignStore();

  // Mock analysis scores
  const analysisScores = {
    spam: { score: 92, label: 'Low spam risk detected', color: Colors.green_70 },
    readability: { score: 78, label: 'Content is clear and readable', color: Colors.green_70 },
    subjectLine: { score: 83, label: 'Subject could be more engaging', color: Colors.yellow_10 },
    links: { score: 100, label: 'All links are valid and working', color: Colors.green_70 },
  };

  // Mock recipients
  const recipients = [
    { name: 'Corporate Event Guests', count: 45 },
    { name: 'Event Attendees', count: 52 },
    { name: '1st Time Visitor', count: 35 },
  ];

  const totalRecipients = recipients.reduce((acc, r) => acc + r.count, 0);

  const handleSendTestEmail = () => {
    alert('Test email sent! (This is a prototype)');
  };

  const handleSaveAsDraft = () => {
    alert('Campaign saved as draft! (This is a prototype)');
  };

  const handleScheduleCampaign = () => {
    alert('Campaign scheduled! (This is a prototype)');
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
        <Section>
          <SectionTitle>SUBJECT & PREVIEW</SectionTitle>
          <PreviewBox>
            <PreviewLabel>Subject line</PreviewLabel>
            <PreviewValue>{currentCampaign.subject || 'Lorem ipsum dolor sit amet'}</PreviewValue>
          </PreviewBox>
          <PreviewBox>
            <PreviewLabel>Preview text</PreviewLabel>
            <PreviewValue>{currentCampaign.previewText || 'Lorem ipsum dolor sit amet, consetcteur adipiscing elit.'}</PreviewValue>
          </PreviewBox>
        </Section>

        <Section>
          <SectionTitle>WHEN TO SEND</SectionTitle>
          <SendOptions>
            <SendOption
              $active={sendOption === 'now'}
              onClick={() => setSendOption('now')}
            >
              <SendOutlined />
              <span>Send now</span>
              <small>within 5 minutes</small>
            </SendOption>
            <SendOption
              $active={sendOption === 'schedule'}
              onClick={() => setSendOption('schedule')}
            >
              <CalendarOutlined />
              <span>Schedule send</span>
              <small>Choose date/time</small>
            </SendOption>
          </SendOptions>

          {sendOption === 'schedule' && (
            <DateTimeRow>
              <DateTimeField>
                <Label>Send date *</Label>
                <DatePicker
                  value={sendDate}
                  onChange={(date) => date && setSendDate(date)}
                  style={{ width: '100%' }}
                />
              </DateTimeField>
              <DateTimeField>
                <Label>Send time *</Label>
                <TimePicker
                  value={sendTime}
                  onChange={(time) => time && setSendTime(time)}
                  format="HH:mm"
                  style={{ width: '100%' }}
                />
              </DateTimeField>
            </DateTimeRow>
          )}
        </Section>

        <Section>
          <SectionTitle>RECIPIENTS</SectionTitle>
          <Label>Target recipients</Label>
          <RecipientsContainer>
            {recipients.map((r) => (
              <RecipientTag key={r.name}>
                {r.name} <span>({r.count})</span>
              </RecipientTag>
            ))}
          </RecipientsContainer>
          <TotalRecipients>
            <span>Total recipients</span>
            <strong>{totalRecipients}</strong>
          </TotalRecipients>
        </Section>

        <Section>
          <SectionHeader>
            <SectionTitle>ANALYSIS</SectionTitle>
            <AnalyzeButton>📊 Analyze</AnalyzeButton>
          </SectionHeader>
          <AnalysisText>
            Your campaign looks great! The subject line is engaging and spam risk is minimal.
            Consider adding more urgency or personalization to boost open rates even further.
          </AnalysisText>
          <AnalysisScores>
            {Object.entries(analysisScores).map(([key, value]) => (
              <ScoreItem key={key}>
                <ScoreLabel>
                  <span style={{ textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1')}</span>
                  <ScoreDescription>{value.label}</ScoreDescription>
                </ScoreLabel>
                <ScoreValue style={{ color: value.color }}>{value.score}</ScoreValue>
              </ScoreItem>
            ))}
          </AnalysisScores>
        </Section>

        <Section>
          <RecurringRow>
            <RecurringLabel>RECURRING CAMPAIGN</RecurringLabel>
            <Switch checked={isRecurring} onChange={setIsRecurring} />
          </RecurringRow>
          {isRecurring && (
            <RecurringInfo>
              <RecurringSend>Send 3</RecurringSend>
              <RecurringDates>Series ends at Sat, 25 Feb 2026</RecurringDates>
            </RecurringInfo>
          )}
        </Section>

        <FooterActions>
          <SendTestButton onClick={handleSendTestEmail}>
            Send test email
          </SendTestButton>
          <ActionButtons>
            <Button onClick={handleSaveAsDraft}>Save as draft</Button>
            <ScheduleButton type="primary" onClick={handleScheduleCampaign}>
              Schedule campaign
            </ScheduleButton>
          </ActionButtons>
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
  display: flex;
  flex-direction: column;
`;

const Section = styled.div`
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid ${Colors.gray_100};
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

const SectionTitle = styled.h3`
  margin: 0 0 16px 0;
  font-size: 12px;
  font-weight: 600;
  color: ${Colors.gray_90};
  letter-spacing: 0.5px;
`;

const PreviewBox = styled.div`
  margin-bottom: 16px;
`;

const PreviewLabel = styled.div`
  font-size: 12px;
  color: ${Colors.gray_90};
  margin-bottom: 4px;
`;

const PreviewValue = styled.div`
  font-size: 14px;
  color: ${Colors.white_20};
  padding: 12px;
  background-color: ${Colors.gray_60};
  border-radius: 8px;
  border: 1px solid ${Colors.gray_100};
`;

const SendOptions = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
`;

const SendOption = styled.button<{ $active: boolean }>`
  flex: 1;
  padding: 16px;
  background-color: ${props => props.$active ? Colors.gray_230 : Colors.gray_60};
  border: 1px solid ${props => props.$active ? Colors.magenta : Colors.gray_100};
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: ${Colors.white_20};

  span {
    font-size: 14px;
    font-weight: 500;
  }

  small {
    font-size: 11px;
    color: ${Colors.gray_90};
  }

  .anticon {
    font-size: 20px;
    color: ${props => props.$active ? Colors.magenta : Colors.gray_90};
  }
`;

const DateTimeRow = styled.div`
  display: flex;
  gap: 12px;
`;

const DateTimeField = styled.div`
  flex: 1;
`;

const Label = styled.label`
  display: block;
  font-size: 13px;
  color: ${Colors.white_20};
  margin-bottom: 8px;
`;

const RecipientsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`;

const RecipientTag = styled(Tag)`
  margin: 0;
  background-color: ${Colors.gray_100};
  border: none;
  color: ${Colors.white_20};
  border-radius: 16px;
  padding: 6px 12px;

  span {
    color: ${Colors.gray_90};
  }
`;

const TotalRecipients = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background-color: ${Colors.gray_60};
  border-radius: 8px;
  border: 1px solid ${Colors.gray_100};

  span {
    color: ${Colors.gray_90};
    font-size: 14px;
  }

  strong {
    font-size: 18px;
    color: ${Colors.white_20};
  }
`;

const AnalyzeButton = styled.button`
  padding: 6px 12px;
  background: none;
  border: 1px solid ${Colors.gray_100};
  border-radius: 4px;
  color: ${Colors.white_20};
  cursor: pointer;
  font-size: 12px;

  &:hover {
    background-color: ${Colors.gray_230};
  }
`;

const AnalysisText = styled.p`
  margin: 0 0 16px 0;
  font-size: 13px;
  color: ${Colors.gray_90};
  line-height: 1.5;
`;

const AnalysisScores = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ScoreItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

const ScoreLabel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  span {
    font-size: 13px;
    color: ${Colors.white_20};
  }
`;

const ScoreDescription = styled.span`
  font-size: 11px !important;
  color: ${Colors.gray_90} !important;
`;

const ScoreValue = styled.div`
  font-size: 18px;
  font-weight: 600;
`;

const RecurringRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const RecurringLabel = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: ${Colors.gray_90};
  letter-spacing: 0.5px;
`;

const RecurringInfo = styled.div`
  margin-top: 16px;
  padding: 16px;
  background-color: ${Colors.gray_60};
  border-radius: 8px;
  border: 1px solid ${Colors.gray_100};
`;

const RecurringSend = styled.div`
  font-size: 24px;
  font-weight: 600;
  color: ${Colors.white_20};
  margin-bottom: 4px;
`;

const RecurringDates = styled.div`
  font-size: 12px;
  color: ${Colors.gray_90};
`;

const FooterActions = styled.div`
  margin-top: auto;
  padding-top: 24px;
  border-top: 1px solid ${Colors.gray_100};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const SendTestButton = styled(Button)`
  background: transparent !important;
  border-color: ${Colors.gray_100} !important;
  color: ${Colors.white_20} !important;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 12px;
`;

const ScheduleButton = styled(Button)`
  background-color: ${Colors.magenta} !important;
  border-color: ${Colors.magenta} !important;

  &:hover {
    background-color: #ff1ad9 !important;
    border-color: #ff1ad9 !important;
  }
`;

export default ScheduleStep;
