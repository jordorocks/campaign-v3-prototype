import { useState } from 'react';
import {
  Button,
  Card,
  Input,
  Typography,
  message,
  Switch,
  Select,
} from 'antd';
import {
  GlobalOutlined,
  CalendarOutlined,
  BookOutlined,
  ShopOutlined,
  InstagramOutlined,
  FacebookOutlined,
  TwitterOutlined,
  LinkedinOutlined,
  SaveOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

// TikTok icon (not in Ant Design)
const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

// Social icon color schemes
const socialIconSchemes = {
  light: { bg: '#ffffff', icon: '#1a1a1a' },
  dark: { bg: '#1a1a1a', icon: '#ffffff' },
  brand: { bg: '#ea00cf', icon: '#ffffff' },
  monochrome: { bg: '#333333', icon: '#888888' },
};

// Mock venue links data
const initialLinks = {
  website: 'https://theautumnorchard.co.uk',
  booking: 'https://www.opentable.co.uk/the-autumn-orchard',
  menu: 'https://theautumnorchard.co.uk/menu',
  events: 'https://theautumnorchard.co.uk/events',
  bookingPlatform: 'opentable',
  social: {
    instagram: 'https://instagram.com/autumnorchard',
    facebook: 'https://facebook.com/autumnorchard',
    tiktok: 'https://tiktok.com/@autumnorchard',
    twitter: '',
    linkedin: '',
  },
  iconStyle: 'dark' as keyof typeof socialIconSchemes,
  showSocialInEmails: true,
};

const bookingPlatforms = [
  { value: 'opentable', label: 'OpenTable' },
  { value: 'resdiary', label: 'ResDiary' },
  { value: 'sevenrooms', label: 'SevenRooms' },
  { value: 'quandoo', label: 'Quandoo' },
  { value: 'thefork', label: 'TheFork' },
  { value: 'custom', label: 'Custom URL' },
];

export default function LinksSettingsDemo() {
  const [links, setLinks] = useState(initialLinks);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSaving(false);
    setSaved(true);
    message.success('Links saved successfully!');
    setTimeout(() => setSaved(false), 2000);
  };

  const updateLink = (field: string, value: string) => {
    setLinks((prev) => ({ ...prev, [field]: value }));
  };

  const updateSocialLink = (platform: string, value: string) => {
    setLinks((prev) => ({
      ...prev,
      social: { ...prev.social, [platform]: value },
    }));
  };

  return (
    <div style={{ padding: 24, maxWidth: 800 }}>
      {/* Breadcrumb */}
      <Text style={{ color: '#666', fontSize: 13 }}>
        Settings / Venue / Links
      </Text>

      {/* Page Header */}
        <div style={{ marginTop: 8, marginBottom: 24 }}>
          <Title level={3} style={{ color: '#fff', margin: 0 }}>
            Link Settings
          </Title>
          <Paragraph style={{ color: '#888', marginTop: 8, marginBottom: 0 }}>
            Configure the links that appear in your email campaigns. These are used by AI when generating content.
          </Paragraph>
        </div>

        {/* Primary Links */}
        <Card
          style={{
            background: '#1a1a1a',
            border: '1px solid #333',
            marginBottom: 20,
          }}
        >
          <Title level={5} style={{ color: '#fff', marginBottom: 16 }}>
            Primary Links
          </Title>
          <Paragraph style={{ color: '#666', fontSize: 12, marginBottom: 20 }}>
            These links are automatically included in your email templates and used by AI for CTAs.
          </Paragraph>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <Text style={{ color: '#888', fontSize: 12, display: 'block', marginBottom: 4 }}>
                <GlobalOutlined style={{ marginRight: 8 }} />
                Website
              </Text>
              <Input
                value={links.website}
                onChange={(e) => updateLink('website', e.target.value)}
                placeholder="https://yourrestaurant.com"
                style={{ background: '#242424', borderColor: '#333' }}
              />
            </div>

            <div>
              <Text style={{ color: '#888', fontSize: 12, display: 'block', marginBottom: 4 }}>
                <CalendarOutlined style={{ marginRight: 8 }} />
                Booking Link
              </Text>
              <div style={{ display: 'flex', gap: 8 }}>
                <Select
                  value={links.bookingPlatform}
                  onChange={(value) => updateLink('bookingPlatform', value)}
                  style={{ width: 150 }}
                  options={bookingPlatforms}
                />
                <Input
                  value={links.booking}
                  onChange={(e) => updateLink('booking', e.target.value)}
                  placeholder="https://booking-platform.com/your-venue"
                  style={{ flex: 1, background: '#242424', borderColor: '#333' }}
                />
              </div>
            </div>

            <div>
              <Text style={{ color: '#888', fontSize: 12, display: 'block', marginBottom: 4 }}>
                <BookOutlined style={{ marginRight: 8 }} />
                Menu
              </Text>
              <Input
                value={links.menu}
                onChange={(e) => updateLink('menu', e.target.value)}
                placeholder="https://yourrestaurant.com/menu"
                style={{ background: '#242424', borderColor: '#333' }}
              />
            </div>

            <div>
              <Text style={{ color: '#888', fontSize: 12, display: 'block', marginBottom: 4 }}>
                <ShopOutlined style={{ marginRight: 8 }} />
                Events
              </Text>
              <Input
                value={links.events}
                onChange={(e) => updateLink('events', e.target.value)}
                placeholder="https://yourrestaurant.com/events"
                style={{ background: '#242424', borderColor: '#333' }}
              />
            </div>
          </div>
        </Card>

        {/* Social Links */}
        <Card
          style={{
            background: '#1a1a1a',
            border: '1px solid #333',
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div>
              <Title level={5} style={{ color: '#fff', margin: 0 }}>
                Social Media Links
              </Title>
              <Paragraph style={{ color: '#666', fontSize: 12, margin: '4px 0 0' }}>
                Add your social profiles. These will appear in your email footer.
              </Paragraph>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Text style={{ color: '#888', fontSize: 12 }}>Show in emails</Text>
              <Switch
                checked={links.showSocialInEmails}
                onChange={(checked) => setLinks((prev) => ({ ...prev, showSocialInEmails: checked }))}
                style={{ background: links.showSocialInEmails ? '#ea00cf' : '#333' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <Text style={{ color: '#888', fontSize: 12, display: 'block', marginBottom: 4 }}>
                <InstagramOutlined style={{ marginRight: 8 }} />
                Instagram
              </Text>
              <Input
                value={links.social.instagram}
                onChange={(e) => updateSocialLink('instagram', e.target.value)}
                placeholder="https://instagram.com/yourvenue"
                style={{ background: '#242424', borderColor: '#333' }}
              />
            </div>

            <div>
              <Text style={{ color: '#888', fontSize: 12, display: 'block', marginBottom: 4 }}>
                <FacebookOutlined style={{ marginRight: 8 }} />
                Facebook
              </Text>
              <Input
                value={links.social.facebook}
                onChange={(e) => updateSocialLink('facebook', e.target.value)}
                placeholder="https://facebook.com/yourvenue"
                style={{ background: '#242424', borderColor: '#333' }}
              />
            </div>

            <div>
              <Text style={{ color: '#888', fontSize: 12, display: 'block', marginBottom: 4 }}>
                <span style={{ marginRight: 8 }}><TikTokIcon /></span>
                TikTok
              </Text>
              <Input
                value={links.social.tiktok}
                onChange={(e) => updateSocialLink('tiktok', e.target.value)}
                placeholder="https://tiktok.com/@yourvenue"
                style={{ background: '#242424', borderColor: '#333' }}
              />
            </div>

            <div>
              <Text style={{ color: '#888', fontSize: 12, display: 'block', marginBottom: 4 }}>
                <TwitterOutlined style={{ marginRight: 8 }} />
                X (Twitter)
              </Text>
              <Input
                value={links.social.twitter}
                onChange={(e) => updateSocialLink('twitter', e.target.value)}
                placeholder="https://x.com/yourvenue"
                style={{ background: '#242424', borderColor: '#333' }}
              />
            </div>

            <div>
              <Text style={{ color: '#888', fontSize: 12, display: 'block', marginBottom: 4 }}>
                <LinkedinOutlined style={{ marginRight: 8 }} />
                LinkedIn
              </Text>
              <Input
                value={links.social.linkedin}
                onChange={(e) => updateSocialLink('linkedin', e.target.value)}
                placeholder="https://linkedin.com/company/yourvenue"
                style={{ background: '#242424', borderColor: '#333' }}
              />
            </div>
          </div>
        </Card>

        {/* Social Icon Style */}
        <Card
          style={{
            background: '#1a1a1a',
            border: '1px solid #333',
            marginBottom: 20,
          }}
        >
          <Title level={5} style={{ color: '#fff', marginBottom: 8 }}>
            Social Icon Style
          </Title>
          <Paragraph style={{ color: '#666', fontSize: 12, marginBottom: 16 }}>
            Choose how social icons appear in your email templates.
          </Paragraph>

          <div style={{ display: 'flex', gap: 16 }}>
            {Object.entries(socialIconSchemes).map(([key, scheme]) => (
              <div
                key={key}
                onClick={() => setLinks((prev) => ({ ...prev, iconStyle: key as keyof typeof socialIconSchemes }))}
                style={{
                  cursor: 'pointer',
                  padding: 12,
                  borderRadius: 8,
                  border: links.iconStyle === key ? '2px solid #ea00cf' : '2px solid #333',
                  background: '#242424',
                  textAlign: 'center',
                }}
              >
                <div style={{ display: 'flex', gap: 8, marginBottom: 8, justifyContent: 'center' }}>
                  {[InstagramOutlined, FacebookOutlined].map((Icon, i) => (
                    <div
                      key={i}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 6,
                        background: scheme.bg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon style={{ color: scheme.icon, fontSize: 16 }} />
                    </div>
                  ))}
                </div>
                <Text style={{ color: '#fff', fontSize: 11, textTransform: 'capitalize' }}>
                  {key}
                </Text>
              </div>
            ))}
          </div>
        </Card>

        {/* AI Usage Info */}
        <Card
          style={{
            background: 'rgba(124, 58, 237, 0.1)',
            border: '1px solid rgba(124, 58, 237, 0.3)',
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', gap: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 8,
                background: 'rgba(124, 58, 237, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: 20 }}>🤖</span>
            </div>
            <div>
              <Text strong style={{ color: '#a78bfa', display: 'block' }}>
                How AI uses these links
              </Text>
              <Paragraph style={{ color: '#888', fontSize: 12, margin: '4px 0 0' }}>
                When you use "Create it for me" or "Remix", AI automatically inserts the appropriate links
                based on your campaign content. For example, event campaigns will include your Events link,
                and all emails include your Booking link as the primary CTA.
              </Paragraph>
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <Button
          type="primary"
          size="large"
          onClick={handleSave}
          loading={saving}
          icon={saved ? <CheckCircleOutlined /> : <SaveOutlined />}
          style={{
            background: saved ? '#52c41a' : '#ea00cf',
            borderColor: saved ? '#52c41a' : '#ea00cf',
            height: 44,
          }}
        >
          {saved ? 'Saved!' : 'Save Changes'}
        </Button>
    </div>
  );
}
