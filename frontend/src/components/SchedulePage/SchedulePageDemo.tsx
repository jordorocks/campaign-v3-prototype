import { useState } from 'react';
import {
  Button,
  Card,
  Input,
  DatePicker,
  TimePicker,
  Tag,
  Typography,
  Drawer,
  Radio,
  Divider,
  message,
  Progress,
  Upload,
} from 'antd';
import type { UploadFile } from 'antd';
import {
  DesktopOutlined,
  MobileOutlined,
  ArrowLeftOutlined,
  ThunderboltOutlined,
  SendOutlined,
  SaveOutlined,
  CalendarOutlined,
  LoadingOutlined,
  CheckCircleOutlined,
  PictureOutlined,
  DeleteOutlined,
  InboxOutlined,
} from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { remixCampaign, resetRemix } from '../../store/campaignSlice';

const { Text, Paragraph } = Typography;
const { TextArea } = Input;

// Mock campaign data
const mockCampaign = {
  id: 1,
  name: 'Autumn Orchard Campaign',
  subject: 'Fresh seasonal flavours await at The Autumn Orchard',
  previewText: 'New autumn menu launching October 15th',
  recipients: ['Corporate Event Guests', 'Event Attendees', '1st Time Visitor'],
  totalRecipients: 132,
  analysis: {
    spamScore: 92,
    readability: 78,
    subjectLine: 83,
    links: 100,
  },
};

// Quick remix suggestions
const quickRemixes = [
  { label: 'Make it shorter', action: 'shorter' },
  { label: 'More casual', action: 'casual' },
  { label: 'Add urgency', action: 'urgent' },
];

// Structure options
const structureOptions = [
  { label: '+ Add testimonial', action: 'testimonial' },
  { label: '+ Add event details', action: 'event-details' },
];

const { Dragger } = Upload;

export default function SchedulePageDemo() {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [remixOpen, setRemixOpen] = useState(false);
  const [remixPrompt, setRemixPrompt] = useState('');
  const [sendMode, setSendMode] = useState<'now' | 'schedule'>('schedule');
  const [uploadedImages, setUploadedImages] = useState<UploadFile[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const dispatch = useAppDispatch();
  const { remix } = useAppSelector((state) => state.campaign);

  const isRemixing = remix.status === 'loading';
  const remixCount = remix.count;
  const maxRemix = remix.maxCount;

  const handleRemix = async (prompt: string, type: 'content' | 'structure') => {
    if (remixCount >= maxRemix) {
      message.warning(`Maximum remix limit (${maxRemix}) reached`);
      return;
    }

    try {
      await dispatch(
        remixCampaign({
          campaignId: mockCampaign.id,
          prompt,
          type,
        })
      ).unwrap();
      message.success('Changes applied!');
      setRemixPrompt('');
    } catch {
      message.error('Failed to apply changes. Please try again.');
    }
  };

  const handleQuickRemix = (action: string) => {
    const prompts: Record<string, string> = {
      shorter: 'Make the email content more concise',
      casual: 'Make the tone more casual and friendly',
      urgent: 'Add more urgency to encourage immediate action',
      testimonial: 'Add a customer testimonial section',
      'event-details': 'Add an event details section',
    };
    handleRemix(prompts[action], action.includes('section') ? 'structure' : 'content');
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
      <div style={{ marginBottom: 20 }}>
        <Text style={{ color: '#666', fontSize: 14 }}>
          Campaigns / Create campaign / {mockCampaign.name}
        </Text>
      </div>

      {/* Steps indicator */}
      <div style={{ display: 'flex', gap: 40, marginBottom: 30 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 20 }} />
          <Text style={{ color: '#666' }}>Select a template</Text>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 20 }} />
          <Text style={{ color: '#666' }}>Customise content</Text>
        </div>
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
            3
          </div>
          <Text style={{ color: '#fff' }}>Schedule campaign</Text>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 30 }}>
        {/* Left: Email Preview */}
        <div style={{ flex: 1 }}>
          {/* Controls */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              marginBottom: 20,
            }}
          >
            <Button
              icon={<ArrowLeftOutlined />}
              style={{ background: '#1a1a1a', borderColor: '#333', color: '#fff' }}
            >
              Back
            </Button>

            {/* View Toggle */}
            <div
              style={{
                display: 'flex',
                gap: 4,
                background: '#1a1a1a',
                padding: 4,
                borderRadius: 6,
              }}
            >
              <Button
                type={viewMode === 'desktop' ? 'primary' : 'text'}
                icon={<DesktopOutlined />}
                onClick={() => setViewMode('desktop')}
                style={{
                  background: viewMode === 'desktop' ? '#333' : 'transparent',
                  borderColor: 'transparent',
                  color: '#fff',
                }}
              >
                Desktop
              </Button>
              <Button
                type={viewMode === 'mobile' ? 'primary' : 'text'}
                icon={<MobileOutlined />}
                onClick={() => setViewMode('mobile')}
                style={{
                  background: viewMode === 'mobile' ? '#333' : 'transparent',
                  borderColor: 'transparent',
                  color: '#fff',
                }}
              >
                Mobile
              </Button>
            </div>

            {/* REMIX BUTTON - NEW */}
            <Button
              onClick={() => setRemixOpen(true)}
              icon={<ThunderboltOutlined />}
              style={{
                marginLeft: 'auto',
                background: 'linear-gradient(135deg, #ea00cf 0%, #ff6b6b 100%)',
                borderColor: 'transparent',
                color: '#fff',
              }}
            >
              Remix
              {remixCount > 0 && (
                <Tag
                  style={{
                    marginLeft: 8,
                    background: 'rgba(255,255,255,0.2)',
                    border: 'none',
                    color: '#fff',
                  }}
                >
                  {remixCount}/{maxRemix}
                </Tag>
              )}
            </Button>
          </div>

          {/* Email Preview Card */}
          <Card
            style={{
              background: '#1a1a1a',
              border: '1px solid #333',
              height: 500,
            }}
          >
            <div
              style={{
                width: viewMode === 'desktop' ? '100%' : 375,
                margin: '0 auto',
                height: '100%',
                background: '#242424',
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
                  Email Preview
                </Text>
                <Text style={{ color: '#ea00cf', fontSize: 12 }}>
                  AI Generated Campaign
                </Text>
              </div>
            </div>
          </Card>
        </div>

        {/* Right: Settings Panel */}
        <div style={{ width: 380 }}>
          {/* Subject & Preview */}
          <Card
            style={{
              background: '#1a1a1a',
              border: '1px solid #333',
              marginBottom: 20,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 16,
              }}
            >
              <Text strong style={{ color: '#fff' }}>
                SUBJECT & PREVIEW
              </Text>
              <Button
                type="link"
                icon={<ThunderboltOutlined />}
                style={{ padding: 0, color: '#ea00cf' }}
              >
                Generate with AI
              </Button>
            </div>

            <div style={{ marginBottom: 16 }}>
              <Text style={{ color: '#a0a0a0', fontSize: 12, display: 'block', marginBottom: 4 }}>
                Subject line (60 characters recommended)
              </Text>
              <Input
                defaultValue={mockCampaign.subject}
                style={{ background: '#242424', borderColor: '#333' }}
                suffix={
                  <Text style={{ color: '#666', fontSize: 12 }}>
                    {mockCampaign.subject.length}/70
                  </Text>
                }
              />
            </div>

            <div>
              <Text style={{ color: '#a0a0a0', fontSize: 12, display: 'block', marginBottom: 4 }}>
                Preview text
              </Text>
              <TextArea
                defaultValue={mockCampaign.previewText}
                rows={2}
                style={{ background: '#242424', borderColor: '#333' }}
                showCount
                maxLength={130}
              />
            </div>
          </Card>

          {/* When to Send */}
          <Card
            style={{
              background: '#1a1a1a',
              border: '1px solid #333',
              marginBottom: 20,
            }}
          >
            <Text strong style={{ color: '#fff', display: 'block', marginBottom: 16 }}>
              WHEN TO SEND
            </Text>

            <Radio.Group
              value={sendMode}
              onChange={(e) => setSendMode(e.target.value)}
              style={{ display: 'flex', gap: 12, marginBottom: 16 }}
            >
              <Radio.Button
                value="now"
                style={{
                  flex: 1,
                  textAlign: 'center',
                  background: sendMode === 'now' ? '#242424' : 'transparent',
                }}
              >
                Send now
              </Radio.Button>
              <Radio.Button
                value="schedule"
                style={{
                  flex: 1,
                  textAlign: 'center',
                  background: sendMode === 'schedule' ? '#242424' : 'transparent',
                }}
              >
                <CalendarOutlined /> Schedule send
              </Radio.Button>
            </Radio.Group>

            {sendMode === 'schedule' && (
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <Text style={{ color: '#a0a0a0', fontSize: 12, display: 'block', marginBottom: 4 }}>
                    Send date
                  </Text>
                  <DatePicker
                    style={{ width: '100%', background: '#242424', borderColor: '#333' }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <Text style={{ color: '#a0a0a0', fontSize: 12, display: 'block', marginBottom: 4 }}>
                    Send time
                  </Text>
                  <TimePicker
                    format="HH:mm"
                    style={{ width: '100%', background: '#242424', borderColor: '#333' }}
                  />
                </div>
              </div>
            )}
          </Card>

          {/* Recipients */}
          <Card
            style={{
              background: '#1a1a1a',
              border: '1px solid #333',
              marginBottom: 20,
            }}
          >
            <Text strong style={{ color: '#fff', display: 'block', marginBottom: 16 }}>
              RECIPIENTS
            </Text>
            <div style={{ marginBottom: 12 }}>
              {mockCampaign.recipients.map((r) => (
                <Tag
                  key={r}
                  closable
                  style={{
                    background: '#242424',
                    border: '1px solid #333',
                    color: '#fff',
                    marginBottom: 4,
                  }}
                >
                  {r}
                </Tag>
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#a0a0a0' }}>Total recipients</Text>
              <Text strong style={{ color: '#fff', fontSize: 18 }}>
                {mockCampaign.totalRecipients}
              </Text>
            </div>
          </Card>

          {/* Analysis */}
          <Card
            style={{
              background: '#1a1a1a',
              border: '1px solid #333',
              marginBottom: 20,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 16,
              }}
            >
              <Text strong style={{ color: '#fff' }}>
                ANALYSIS
              </Text>
              <Button
                type="link"
                style={{ padding: 0, color: '#ea00cf' }}
              >
                Analyse
              </Button>
            </div>

            <Paragraph style={{ color: '#a0a0a0', fontSize: 12, marginBottom: 16 }}>
              Your campaign looks great! The subject line is engaging and spam risk
              is minimal.
            </Paragraph>

            {Object.entries(mockCampaign.analysis).map(([key, value]) => (
              <div
                key={key}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <Text style={{ color: '#a0a0a0', textTransform: 'capitalize' }}>
                  {key.replace(/([A-Z])/g, ' $1')}
                </Text>
                <Text
                  style={{
                    color:
                      value >= 90
                        ? '#52c41a'
                        : value >= 70
                        ? '#faad14'
                        : '#ff4d4f',
                    fontWeight: 600,
                  }}
                >
                  {value}
                </Text>
              </div>
            ))}
          </Card>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: 12 }}>
            <Button
              icon={<SendOutlined />}
              style={{ background: '#242424', borderColor: '#333', color: '#fff' }}
            >
              Send test email
            </Button>
            <Button
              icon={<SaveOutlined />}
              style={{ background: '#242424', borderColor: '#333', color: '#fff' }}
            >
              Save as draft
            </Button>
            <Button
              type="primary"
              style={{
                flex: 1,
                background: '#ea00cf',
                borderColor: '#ea00cf',
              }}
            >
              Schedule campaign
            </Button>
          </div>
        </div>
      </div>

      {/* REMIX DRAWER - NEW */}
      <Drawer
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ThunderboltOutlined style={{ color: '#ea00cf' }} />
            <span>Remix your email</span>
            <Tag style={{ marginLeft: 'auto' }}>
              {remixCount}/{maxRemix} used
            </Tag>
          </div>
        }
        placement="right"
        width={400}
        open={remixOpen}
        onClose={() => {
          setRemixOpen(false);
          setUploadedImages([]);
          setImagePreview(null);
          dispatch(resetRemix());
        }}
        styles={{
          header: { background: '#1a1a1a', borderBottom: '1px solid #333' },
          body: { background: '#1a1a1a', padding: 24 },
        }}
      >
        <Paragraph style={{ color: '#a0a0a0', marginBottom: 24 }}>
          Describe how you'd like to change the email, upload a reference image,
          or use the quick options below.
        </Paragraph>

        {/* Custom Prompt */}
        <Text style={{ color: '#fff', display: 'block', marginBottom: 8, fontSize: 13 }}>
          Describe your changes
        </Text>
        <TextArea
          placeholder="e.g., Make the opening more exciting and add a sense of urgency..."
          rows={3}
          value={remixPrompt}
          onChange={(e) => setRemixPrompt(e.target.value)}
          maxLength={500}
          showCount
          style={{
            background: '#242424',
            borderColor: '#333',
            marginBottom: 16,
          }}
        />

        {/* Image Upload Section */}
        <div style={{ marginBottom: 16 }}>
          <Text style={{ color: '#888', display: 'block', marginBottom: 8, fontSize: 12 }}>
            <PictureOutlined style={{ marginRight: 8 }} />
            Reference image (optional)
          </Text>

          {imagePreview ? (
            <div
              style={{
                position: 'relative',
                borderRadius: 8,
                overflow: 'hidden',
              }}
            >
              <img
                src={imagePreview}
                alt="Preview"
                style={{
                  width: '100%',
                  maxHeight: 150,
                  objectFit: 'cover',
                  borderRadius: 8,
                }}
              />
              <Button
                type="text"
                icon={<DeleteOutlined />}
                onClick={() => {
                  setUploadedImages([]);
                  setImagePreview(null);
                }}
                style={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  background: 'rgba(0,0,0,0.6)',
                  color: '#fff',
                  border: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '8px 12px',
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                }}
              >
                <Text style={{ color: '#fff', fontSize: 11 }}>
                  AI will use this image as reference
                </Text>
              </div>
            </div>
          ) : (
            <Dragger
              accept="image/*"
              fileList={uploadedImages}
              beforeUpload={(file) => {
                const reader = new FileReader();
                reader.onload = (e) => {
                  setImagePreview(e.target?.result as string);
                };
                reader.readAsDataURL(file);
                setUploadedImages([file]);
                return false; // Prevent auto upload
              }}
              showUploadList={false}
              style={{
                background: '#242424',
                border: '1px dashed #444',
                borderRadius: 8,
                padding: '12px 0',
              }}
            >
              <p style={{ marginBottom: 4 }}>
                <InboxOutlined style={{ fontSize: 24, color: '#555' }} />
              </p>
              <p style={{ color: '#666', margin: 0, fontSize: 12 }}>
                Drop image or click to upload
              </p>
            </Dragger>
          )}
        </div>

        <Button
          type="primary"
          block
          onClick={() => handleRemix(remixPrompt, 'content')}
          disabled={!remixPrompt.trim() || isRemixing || remixCount >= maxRemix}
          loading={isRemixing}
          style={{
            height: 44,
            background: '#ea00cf',
            borderColor: '#ea00cf',
            marginBottom: 24,
          }}
          icon={isRemixing ? <LoadingOutlined /> : <ThunderboltOutlined />}
        >
          Apply changes
        </Button>

        {isRemixing && (
          <Progress
            percent={50}
            status="active"
            strokeColor="#ea00cf"
            trailColor="#333"
            showInfo={false}
            style={{ marginBottom: 24 }}
          />
        )}

        <Divider style={{ borderColor: '#333' }}>
          <Text style={{ color: '#666' }}>Quick changes</Text>
        </Divider>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          {quickRemixes.map((item) => (
            <Button
              key={item.action}
              onClick={() => handleQuickRemix(item.action)}
              disabled={isRemixing || remixCount >= maxRemix}
              style={{
                background: '#242424',
                borderColor: '#333',
                color: '#fff',
              }}
            >
              {item.label}
            </Button>
          ))}
        </div>

        <Divider style={{ borderColor: '#333' }}>
          <Text style={{ color: '#666' }}>Add section</Text>
        </Divider>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {structureOptions.map((item) => (
            <Button
              key={item.action}
              onClick={() => handleQuickRemix(item.action)}
              disabled={isRemixing || remixCount >= maxRemix}
              style={{
                background: '#242424',
                borderColor: '#333',
                color: '#fff',
              }}
            >
              {item.label}
            </Button>
          ))}
        </div>

        {/* Remix History */}
        {remix.history.length > 0 && (
          <>
            <Divider style={{ borderColor: '#333' }}>
              <Text style={{ color: '#666' }}>History</Text>
            </Divider>
            {remix.history.map((entry, i) => (
              <Card
                key={i}
                size="small"
                style={{
                  background: '#242424',
                  border: '1px solid #333',
                  marginBottom: 8,
                }}
              >
                <Text style={{ color: '#fff', fontSize: 12 }}>
                  {entry.changes[0]}
                </Text>
                <br />
                <Text style={{ color: '#666', fontSize: 10 }}>
                  {new Date(entry.timestamp).toLocaleTimeString()}
                </Text>
              </Card>
            ))}
          </>
        )}
      </Drawer>
    </div>
  );
}
