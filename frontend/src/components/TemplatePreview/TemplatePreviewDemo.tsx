import { useState } from 'react';
import { Button, Card, Drawer, Tag, Typography, Tabs, Tooltip, message } from 'antd';
import {
  DesktopOutlined,
  MobileOutlined,
  StarOutlined,
  FormatPainterOutlined,
  CheckCircleOutlined,
  LoadingOutlined,
} from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { applyBrand } from '../../store/campaignSlice';

const { Title, Text, Paragraph } = Typography;

// Mock template data
const mockTemplates = [
  {
    id: 1,
    name: 'Fresh This Week',
    description: 'Weekly specials featuring your best dishes with mouth-watering hero imagery',
    keywords: ['weekly', 'specials', 'menu'],
    thumbnailUrl: 'https://placehold.co/300x400/1a1a1a/ea00cf?text=Fresh+This+Week',
  },
  {
    id: 2,
    name: 'Happy Hour Heroes',
    description: 'Vibrant cocktail specials with eye-catching drink photography',
    keywords: ['happy hour', 'drinks', 'cocktails', 'bar', 'specials'],
    thumbnailUrl: 'https://placehold.co/300x400/1a1a1a/00ffff?text=Happy+Hour',
  },
  {
    id: 3,
    name: 'Event Announcement',
    description: 'Bold event promotion with date, time, and booking call-to-action',
    keywords: ['event', 'announcement', 'party'],
    thumbnailUrl: 'https://placehold.co/300x400/1a1a1a/ffd700?text=Event',
  },
  {
    id: 4,
    name: 'Seasonal Launch',
    description: 'New season menu launch with seasonal imagery and highlights',
    keywords: ['seasonal', 'autumn', 'menu', 'launch'],
    thumbnailUrl: 'https://placehold.co/300x400/1a1a1a/ff6b6b?text=Seasonal',
  },
];

// Mock check if venue has brand
const hasBrandData = true; // Toggle this to test disabled state

export default function TemplatePreviewDemo() {
  const [selectedTemplate, setSelectedTemplate] = useState(mockTemplates[1]);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const dispatch = useAppDispatch();
  const { brandApplication } = useAppSelector((state) => state.campaign);

  const isApplying = brandApplication.status === 'loading';
  const isApplied = brandApplication.status === 'success';

  const handleApplyBrand = async () => {
    if (!hasBrandData) {
      message.warning('Please set up your brand first');
      return;
    }

    try {
      await dispatch(
        applyBrand({ templateId: selectedTemplate.id, venueId: 1 })
      ).unwrap();
      message.success('Brand applied successfully!');
    } catch {
      message.error('Failed to apply brand. Please try again.');
    }
  };

  const handleUseTemplate = () => {
    message.info('Continue to customise content...');
    setDrawerOpen(false);
  };

  return (
    <div
      style={{
        padding: 40,
        background: '#0a0a0a',
        minHeight: '100vh',
      }}
    >
      {/* Page Header */}
      <div style={{ marginBottom: 30 }}>
        <Text style={{ color: '#666', fontSize: 14 }}>
          Campaigns / Create campaign / Autumn Orchard Campaign
        </Text>
        <Title level={2} style={{ color: '#fff', marginTop: 10, marginBottom: 0 }}>
          Select a template
        </Title>
      </div>

      {/* Steps indicator */}
      <div style={{ display: 'flex', gap: 40, marginBottom: 30 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: '#ea00cf',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
            }}
          >
            1
          </div>
          <Text style={{ color: '#fff' }}>Select a template</Text>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: '#333',
              color: '#666',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
            }}
          >
            2
          </div>
          <Text style={{ color: '#666' }}>Customise content</Text>
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        defaultActiveKey="nollie"
        style={{ marginBottom: 20 }}
        items={[
          { key: 'nollie', label: 'nollie templates' },
          { key: 'saved', label: 'My saved templates' },
        ]}
      />

      {/* Recommended Templates */}
      <div style={{ marginBottom: 30 }}>
        <Text style={{ color: '#fff', fontWeight: 500, display: 'block', marginBottom: 16 }}>
          Recommended templates (5)
        </Text>
        <div style={{ display: 'flex', gap: 16 }}>
          {mockTemplates.slice(0, 2).map((template) => (
            <Card
              key={template.id}
              hoverable
              onClick={() => {
                setSelectedTemplate(template);
                setDrawerOpen(true);
              }}
              style={{
                width: 220,
                background: '#1a1a1a',
                border:
                  selectedTemplate?.id === template.id
                    ? '2px solid #ea00cf'
                    : '1px solid #333',
              }}
              cover={
                <div
                  style={{
                    height: 160,
                    background: `linear-gradient(135deg, #242424 0%, #1a1a1a 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      width: 80,
                      height: 100,
                      background: '#333',
                      borderRadius: 4,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <DesktopOutlined style={{ color: '#666', fontSize: 24 }} />
                  </div>
                </div>
              }
            >
              <Title level={5} style={{ color: '#fff', marginBottom: 4 }}>
                {template.name}
              </Title>
              <Paragraph
                style={{ color: '#a0a0a0', fontSize: 12, marginBottom: 0 }}
                ellipsis={{ rows: 2 }}
              >
                {template.description}
              </Paragraph>
            </Card>
          ))}
        </div>
      </div>

      {/* All Templates */}
      <div>
        <Text style={{ color: '#fff', fontWeight: 500, display: 'block', marginBottom: 16 }}>
          All templates (16)
        </Text>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {mockTemplates.map((template) => (
            <Card
              key={template.id}
              hoverable
              onClick={() => {
                setSelectedTemplate(template);
                setDrawerOpen(true);
              }}
              style={{
                width: 180,
                background: '#1a1a1a',
                border:
                  selectedTemplate?.id === template.id
                    ? '2px solid #ea00cf'
                    : '1px solid #333',
              }}
              cover={
                <div
                  style={{
                    height: 120,
                    background: `linear-gradient(135deg, #242424 0%, #1a1a1a 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <DesktopOutlined style={{ color: '#666', fontSize: 20 }} />
                </div>
              }
            >
              <Text style={{ color: '#fff', fontSize: 13 }}>{template.name}</Text>
            </Card>
          ))}
        </div>
      </div>

      {/* Template Preview Drawer */}
      <Drawer
        title={null}
        placement="right"
        width={700}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        styles={{
          header: { display: 'none' },
          body: { background: '#1a1a1a', padding: 0 },
        }}
      >
        <div style={{ display: 'flex', height: '100%' }}>
          {/* Preview Area */}
          <div
            style={{
              flex: 1,
              background: '#242424',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
            }}
          >
            <div
              style={{
                width: viewMode === 'desktop' ? '100%' : 375,
                maxWidth: 600,
                height: 500,
                background: '#333',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'width 0.3s',
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <DesktopOutlined
                  style={{ fontSize: 48, color: '#666', marginBottom: 16 }}
                />
                <Text style={{ color: '#666', display: 'block' }}>
                  {selectedTemplate?.name} Preview
                </Text>
                {isApplied && (
                  <Tag
                    color="green"
                    style={{ marginTop: 8 }}
                    icon={<CheckCircleOutlined />}
                  >
                    Brand Applied
                  </Tag>
                )}
              </div>
            </div>
          </div>

          {/* Details Panel */}
          <div
            style={{
              width: 300,
              padding: 24,
              borderLeft: '1px solid #333',
            }}
          >
            <Title level={4} style={{ color: '#fff', marginBottom: 8 }}>
              {selectedTemplate?.name}
            </Title>

            <div style={{ marginBottom: 16 }}>
              {selectedTemplate?.keywords.map((keyword) => (
                <Tag
                  key={keyword}
                  style={{
                    background: '#242424',
                    border: '1px solid #333',
                    color: '#fff',
                    marginBottom: 4,
                  }}
                >
                  {keyword}
                </Tag>
              ))}
            </div>

            <Paragraph style={{ color: '#a0a0a0', marginBottom: 24 }}>
              {selectedTemplate?.description}
            </Paragraph>

            {/* View Toggle */}
            <div
              style={{
                display: 'flex',
                gap: 8,
                marginBottom: 24,
                background: '#242424',
                padding: 4,
                borderRadius: 6,
              }}
            >
              <Button
                type={viewMode === 'desktop' ? 'primary' : 'text'}
                icon={<DesktopOutlined />}
                onClick={() => setViewMode('desktop')}
                style={{
                  flex: 1,
                  background: viewMode === 'desktop' ? '#333' : 'transparent',
                  borderColor: 'transparent',
                }}
              >
                Desktop
              </Button>
              <Button
                type={viewMode === 'mobile' ? 'primary' : 'text'}
                icon={<MobileOutlined />}
                onClick={() => setViewMode('mobile')}
                style={{
                  flex: 1,
                  background: viewMode === 'mobile' ? '#333' : 'transparent',
                  borderColor: 'transparent',
                }}
              >
                Mobile
              </Button>
            </div>

            {/* Action Buttons - NEW DESIGN */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Apply my brand button - NEW */}
              <Tooltip
                title={
                  !hasBrandData ? 'Set up your brand in Settings first' : ''
                }
              >
                <Button
                  size="large"
                  onClick={handleApplyBrand}
                  disabled={!hasBrandData || isApplying}
                  loading={isApplying}
                  style={{
                    height: 44,
                    background: isApplied ? '#52c41a' : '#242424',
                    borderColor: isApplied ? '#52c41a' : '#333',
                    color: '#fff',
                  }}
                  icon={
                    isApplied ? (
                      <CheckCircleOutlined />
                    ) : isApplying ? (
                      <LoadingOutlined />
                    ) : (
                      <FormatPainterOutlined />
                    )
                  }
                >
                  {isApplied ? 'Brand Applied' : 'Apply my brand'}
                </Button>
              </Tooltip>

              <Button
                size="large"
                style={{
                  height: 44,
                  background: 'transparent',
                  borderColor: '#333',
                  color: '#fff',
                }}
                icon={<StarOutlined />}
              >
                Save to my templates
              </Button>

              <Button
                type="primary"
                size="large"
                onClick={handleUseTemplate}
                style={{
                  height: 44,
                  background: '#ea00cf',
                  borderColor: '#ea00cf',
                }}
              >
                Use template
              </Button>
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
