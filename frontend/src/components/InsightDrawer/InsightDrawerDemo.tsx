import { useState } from 'react';
import { Button, Card, Drawer, Tag, Typography, Modal, Progress, message, Input } from 'antd';
import {
  BulbOutlined,
  ThunderboltOutlined,
  ArrowRightOutlined,
  LoadingOutlined,
  CheckCircleOutlined,
  SearchOutlined,
  HomeOutlined,
  EnvironmentOutlined,
  FileTextOutlined,
  CalendarOutlined,
  SettingOutlined,
  LikeOutlined,
  DislikeOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { createAICampaign, resetAICreation } from '../../store/campaignSlice';

const { Title, Text, Paragraph } = Typography;

// Mock insight data
const mockInsights = [
  {
    id: 1,
    title: 'Autumn Orchard Campaign',
    description:
      "Autumn orchards truly offer a unique sensory experience - capturing that seasonal atmosphere while highlighting partnerships with nearby orchards and cider houses. The 'Orchard to Table' journey focusing on seasonal produce, new menu items, and special autumn events will create a compelling narrative.",
    strategy:
      "Launch an 'Orchard to Table' campaign featuring a seasonal autumn menu featuring locally sourced produce. Partner with nearby orchards for exclusive apple varieties and cider pairings.",
    keyMessages: [
      'New autumn menu launching October 15th',
      'Exclusive partnership with Kent orchards',
      'Weekend foraging experiences available',
      'Limited-time cider flight pairings',
    ],
    suggestedAudience: 'Foodies and local community members',
    suggestedTiming: 'Thursday 3PM',
    suggestedTimingDetail: 'Best time for weekend planning decisions',
  },
  {
    id: 2,
    title: 'Monday Revival Strategy',
    description:
      'Target the quieter Monday crowd with exclusive deals and promotions. Create a "Monday Club" loyalty program to boost weekday visits.',
    strategy: 'Launch Monday-specific promotions with 2-for-1 deals and early bird specials.',
    keyMessages: [
      'Beat the Monday blues',
      '2-for-1 main courses',
      'Free dessert with booking',
    ],
    suggestedAudience: 'Local workers and regulars',
    suggestedTiming: 'Sunday 6PM',
    suggestedTimingDetail: 'Catch people planning their week',
  },
  {
    id: 3,
    title: 'Weekend Brunch Push',
    description:
      'Promote your weekend brunch menu with stunning food photography and limited-time offers.',
    strategy: 'Highlight signature brunch dishes with user-generated content campaign.',
    keyMessages: [
      'New brunch menu items',
      'Bottomless drinks available',
      'Kids eat free on Sundays',
    ],
    suggestedAudience: 'Families and brunch enthusiasts',
    suggestedTiming: 'Thursday 10AM',
    suggestedTimingDetail: 'Weekend planning window',
  },
];

const progressSteps = [
  'Analysing campaign strategy...',
  'Selecting template...',
  'Generating content...',
  'Applying your brand...',
  'Finalising campaign...',
];

export default function InsightDrawerDemo() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedInsight, setSelectedInsight] = useState(mockInsights[0]);
  const dispatch = useAppDispatch();
  const { aiCreation } = useAppSelector((state) => state.campaign);

  const handleOpenInsight = (insight: typeof mockInsights[0]) => {
    setSelectedInsight(insight);
    setDrawerOpen(true);
  };

  const handleManualFlow = () => {
    message.info('Manual flow: Navigate to template selection');
    setDrawerOpen(false);
  };

  const handleAICreate = async () => {
    try {
      await dispatch(
        createAICampaign({ insightId: selectedInsight.id, venueId: 1 })
      ).unwrap();
      message.success('Campaign created! Redirecting to schedule page...');
      setTimeout(() => {
        dispatch(resetAICreation());
        setDrawerOpen(false);
      }, 2000);
    } catch {
      message.error('Failed to create campaign. Please try again.');
    }
  };

  const isLoading = aiCreation.status === 'loading';
  const isSuccess = aiCreation.status === 'success';

  // Calculate progress percentage based on current step
  const currentStepIndex = progressSteps.findIndex(
    (step) => step === aiCreation.progress
  );
  const progressPercent =
    currentStepIndex >= 0
      ? Math.round(((currentStepIndex + 1) / progressSteps.length) * 100)
      : 0;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0a0a' }}>
      {/* Sidebar */}
      <div
        style={{
          width: 56,
          background: '#0a0a0a',
          borderRight: '1px solid #1a1a1a',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 16,
          paddingBottom: 16,
        }}
      >
        {/* Logo */}
        <div
          style={{
            width: 32,
            height: 32,
            background: '#ea00cf',
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
            fontWeight: 'bold',
            color: '#fff',
            fontSize: 16,
          }}
        >
          N
        </div>

        {/* Nav Icons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Button
            type="text"
            icon={<EnvironmentOutlined style={{ fontSize: 18 }} />}
            style={{ color: '#ea00cf', background: 'rgba(234, 0, 207, 0.1)' }}
          />
          <Button
            type="text"
            icon={<FileTextOutlined style={{ fontSize: 18 }} />}
            style={{ color: '#666' }}
          />
          <Button
            type="text"
            icon={<CalendarOutlined style={{ fontSize: 18 }} />}
            style={{ color: '#666' }}
          />
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Bottom section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Text
            style={{
              color: '#444',
              fontSize: 9,
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              transform: 'rotate(180deg)',
              marginBottom: 8,
            }}
          >
            GLOBAL
          </Text>
          <Button
            type="text"
            icon={<HomeOutlined style={{ fontSize: 18 }} />}
            style={{ color: '#666' }}
          />
          <Button
            type="text"
            icon={<SettingOutlined style={{ fontSize: 18 }} />}
            style={{ color: '#666' }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: 24 }}>
        {/* Search Bar */}
        <Input
          placeholder="Search anything..."
          prefix={<SearchOutlined style={{ color: '#666' }} />}
          style={{
            background: '#1a1a1a',
            border: '1px solid #333',
            borderRadius: 8,
            marginBottom: 24,
            maxWidth: 400,
          }}
        />

        {/* Breadcrumb */}
        <Text style={{ color: '#666', fontSize: 13 }}>
          Campaigns / Create campaign
        </Text>

        {/* Page Header */}
        <div style={{ marginTop: 8, marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Title level={3} style={{ color: '#fff', margin: 0 }}>
              Start from scratch
            </Title>
            <Text style={{ color: '#666' }}>▼</Text>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
          <Button
            type="text"
            style={{
              color: '#fff',
              borderBottom: '2px solid #7c3aed',
              borderRadius: 0,
              paddingLeft: 0,
              paddingRight: 0,
              paddingBottom: 8,
            }}
          >
            New Email Campaign
          </Button>
          <Button
            type="text"
            style={{ color: '#666', paddingLeft: 0, paddingRight: 0 }}
          >
            New SMS Campaign
          </Button>
        </div>

        {/* AI Suggestions Section */}
        <div style={{ marginBottom: 24 }}>
          <div
            style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}
          >
            <BulbOutlined style={{ color: '#ea00cf' }} />
            <Text style={{ color: '#fff', fontWeight: 500 }}>
              AI powered suggestions ({mockInsights.length})
            </Text>
          </div>

          {/* Insight Cards Row */}
          <div style={{ display: 'flex', gap: 16, overflowX: 'auto' }}>
            {mockInsights.map((insight) => (
              <Card
                key={insight.id}
                hoverable
                onClick={() => handleOpenInsight(insight)}
                style={{
                  width: 280,
                  minWidth: 280,
                  background: '#1a1a1a',
                  border: selectedInsight?.id === insight.id ? '1px solid #7c3aed' : '1px solid #333',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <Tag
                    style={{
                      background: 'rgba(124, 58, 237, 0.2)',
                      border: '1px solid #7c3aed',
                      color: '#a78bfa',
                      fontSize: 11,
                    }}
                  >
                    AI Insight
                  </Tag>
                </div>
                <Title level={5} style={{ color: '#fff', marginBottom: 8 }}>
                  {insight.title}
                </Title>
                <Paragraph
                  style={{ color: '#888', marginBottom: 0, fontSize: 13 }}
                  ellipsis={{ rows: 2 }}
                >
                  {insight.description}
                </Paragraph>
              </Card>
            ))}
          </div>
        </div>

        {/* Template Library Section */}
        <div>
          <Text style={{ color: '#fff', fontWeight: 500, display: 'block', marginBottom: 16 }}>
            Campaign email templates
          </Text>
          <div style={{ display: 'flex', gap: 16 }}>
            {['Last Min Target', 'Fresh This Week', 'Happy Hour Heroes', 'Event Announcement'].map(
              (name, i) => (
                <Card
                  key={i}
                  hoverable
                  style={{
                    width: 160,
                    background: '#1a1a1a',
                    border: '1px solid #333',
                  }}
                  cover={
                    <div
                      style={{
                        height: 100,
                        background: `linear-gradient(135deg, #242424 0%, #1a1a1a 100%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <FileTextOutlined style={{ color: '#444', fontSize: 24 }} />
                    </div>
                  }
                >
                  <Text style={{ color: '#fff', fontSize: 13 }}>{name}</Text>
                </Card>
              )
            )}
          </div>
        </div>
      </div>

      {/* Insight Drawer */}
      <Drawer
        title={null}
        placement="right"
        width={420}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        styles={{
          header: { display: 'none' },
          body: { background: '#1a1a1a', padding: 0 },
        }}
      >
        <div style={{ padding: 24 }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <BulbOutlined style={{ color: '#ea00cf' }} />
            <Text style={{ color: '#fff', fontWeight: 500 }}>AI Insight</Text>
            <Button
              type="text"
              onClick={() => setDrawerOpen(false)}
              style={{ marginLeft: 'auto', color: '#666' }}
            >
              ✕
            </Button>
          </div>

          {/* Insight Content */}
          <Title level={4} style={{ color: '#fff', marginBottom: 12 }}>
            {selectedInsight.title}
          </Title>

          <Paragraph style={{ color: '#888', marginBottom: 20, fontSize: 13 }}>
            {selectedInsight.description}
          </Paragraph>

          <div style={{ marginBottom: 20 }}>
            <Text strong style={{ color: '#fff', display: 'block', marginBottom: 8, fontSize: 13 }}>
              Strategy
            </Text>
            <Paragraph style={{ color: '#888', fontSize: 13 }}>
              {selectedInsight.strategy}
            </Paragraph>
          </div>

          <div style={{ marginBottom: 20 }}>
            <Text strong style={{ color: '#fff', display: 'block', marginBottom: 8, fontSize: 13 }}>
              Key Messages
            </Text>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {selectedInsight.keyMessages.map((msg, i) => (
                <Tag
                  key={i}
                  style={{
                    background: '#242424',
                    border: '1px solid #333',
                    color: '#ccc',
                    fontSize: 12,
                  }}
                >
                  {msg}
                </Tag>
              ))}
            </div>
          </div>

          {/* Suggested Timing - Prominent */}
          <div style={{ marginBottom: 24 }}>
            <Text strong style={{ color: '#fff', display: 'block', marginBottom: 8, fontSize: 13 }}>
              Suggested Timing
            </Text>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                background: '#242424',
                padding: 12,
                borderRadius: 8,
              }}
            >
              <ClockCircleOutlined style={{ color: '#7c3aed', fontSize: 20 }} />
              <div>
                <Text style={{ color: '#fff', fontWeight: 600, fontSize: 16, display: 'block' }}>
                  {selectedInsight.suggestedTiming}
                </Text>
                <Text style={{ color: '#666', fontSize: 12 }}>
                  {selectedInsight.suggestedTimingDetail}
                </Text>
              </div>
            </div>
          </div>

          {/* Feedback Section */}
          <div
            style={{
              background: '#242424',
              padding: 16,
              borderRadius: 8,
              marginBottom: 24,
            }}
          >
            <Text style={{ color: '#888', display: 'block', marginBottom: 12, fontSize: 13 }}>
              Was this insight helpful?
            </Text>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button
                type="text"
                icon={<LikeOutlined />}
                style={{
                  background: '#333',
                  color: '#fff',
                  border: 'none',
                }}
              />
              <Button
                type="text"
                icon={<DislikeOutlined />}
                style={{
                  background: '#333',
                  color: '#fff',
                  border: 'none',
                }}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: 12 }}>
            <Button
              size="large"
              onClick={handleManualFlow}
              style={{
                flex: 1,
                height: 44,
                background: 'transparent',
                borderColor: '#333',
                color: '#fff',
              }}
              icon={<ArrowRightOutlined />}
            >
              Use this insight
            </Button>
            <Button
              type="primary"
              size="large"
              onClick={handleAICreate}
              loading={isLoading}
              disabled={isLoading || isSuccess}
              style={{
                flex: 1,
                height: 44,
                background: isSuccess ? '#52c41a' : '#7c3aed',
                borderColor: isSuccess ? '#52c41a' : '#7c3aed',
              }}
              icon={
                isSuccess ? (
                  <CheckCircleOutlined />
                ) : isLoading ? (
                  <LoadingOutlined />
                ) : (
                  <ThunderboltOutlined />
                )
              }
            >
              {isSuccess ? 'Created!' : 'Create it for me'}
            </Button>
          </div>

          {/* Loading indicator */}
          {isLoading && aiCreation.progress && (
            <div style={{ marginTop: 16 }}>
              <Text style={{ color: '#888', display: 'block', marginBottom: 8, fontSize: 12 }}>
                {aiCreation.progress}
              </Text>
              <Progress
                percent={progressPercent}
                strokeColor="#7c3aed"
                trailColor="#333"
                showInfo={false}
              />
            </div>
          )}
        </div>
      </Drawer>

      {/* Success Modal */}
      <Modal
        open={isSuccess}
        footer={null}
        closable={false}
        centered
        width={400}
        styles={{
          content: { background: '#1a1a1a', borderRadius: 12 },
        }}
      >
        <div style={{ textAlign: 'center', padding: 24 }}>
          <CheckCircleOutlined
            style={{ fontSize: 64, color: '#52c41a', marginBottom: 16 }}
          />
          <Title level={3} style={{ color: '#fff', marginBottom: 8 }}>
            Campaign Created!
          </Title>
          <Text style={{ color: '#888' }}>
            Redirecting to schedule page...
          </Text>
        </div>
      </Modal>
    </div>
  );
}
