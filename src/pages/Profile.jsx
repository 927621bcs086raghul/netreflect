import React, { useState } from 'react';
import { Layout, Typography, Form, Input, Button, Card, Avatar, Upload, Row, Col, Divider, Switch, Select } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, HomeOutlined, UploadOutlined, EditOutlined } from '@ant-design/icons';
import Header from '../components/Header';
import '../styles/netrelect.css';

const { Content } = Layout;
const { Title, Text } = Typography;
const { Option } = Select;

const Profile = () => {
  const [form] = Form.useForm();
  const [editing, setEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    address: '123 Main St, New York, NY 10001',
    plan: 'Premium',
    autoplay: true,
    notifications: true,
    language: 'English'
  });

  const handleSave = (values) => {
    setUserInfo({ ...userInfo, ...values });
    setEditing(false);
  };

  const uploadProps = {
    name: 'file',
    action: 'https://www.mocky.io/v2/5cc8019d300000980a055e76',
    headers: {
      authorization: 'authorization-text',
    },
  };

  return (
    <Layout className="netrelect-layout">
      <Header />
      <Content style={{ padding: '50px', backgroundColor: '#141414', minHeight: '100vh' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Title level={2} style={{ color: 'white', marginBottom: '30px' }}>
            Manage Profile
          </Title>

          <Row gutter={[24, 24]}>
            {/* Profile Overview */}
            <Col xs={24} lg={8}>
              <Card 
                style={{ backgroundColor: '#1f1f1f', border: '1px solid #333' }}
                bodyStyle={{ textAlign: 'center', padding: '30px' }}
              >
                <Avatar 
                  size={120} 
                  icon={<UserOutlined />} 
                  style={{ backgroundColor: '#e50914', marginBottom: '20px' }}
                />
                <Title level={3} style={{ color: 'white', margin: '0' }}>
                  {userInfo.name}
                </Title>
                <Text style={{ color: '#999', fontSize: '16px' }}>
                  {userInfo.plan} Member
                </Text>
                <div style={{ marginTop: '20px' }}>
                  <Upload {...uploadProps}>
                    <Button 
                      icon={<UploadOutlined />} 
                      style={{ backgroundColor: '#333', borderColor: '#555', color: 'white' }}
                    >
                      Change Photo
                    </Button>
                  </Upload>
                </div>
              </Card>

              {/* Account Info */}
              <Card 
                title={<span style={{ color: 'white' }}>Account Information</span>}
                style={{ backgroundColor: '#1f1f1f', border: '1px solid #333', marginTop: '20px' }}
                bodyStyle={{ color: 'white' }}
              >
                <div style={{ marginBottom: '15px' }}>
                  <Text style={{ color: '#999' }}>Email:</Text><br />
                  <Text style={{ color: 'white' }}>{userInfo.email}</Text>
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <Text style={{ color: '#999' }}>Plan:</Text><br />
                  <Text style={{ color: 'white' }}>{userInfo.plan}</Text>
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <Text style={{ color: '#999' }}>Member since:</Text><br />
                  <Text style={{ color: 'white' }}>January 2023</Text>
                </div>
                <Button 
                  type="primary" 
                  style={{ backgroundColor: '#e50914', borderColor: '#e50914', width: '100%' }}
                >
                  Upgrade Plan
                </Button>
              </Card>
            </Col>

            {/* Profile Details */}
            <Col xs={24} lg={16}>
              <Card 
                title={
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: 'white' }}>Profile Details</span>
                    <Button 
                      icon={<EditOutlined />}
                      onClick={() => setEditing(!editing)}
                      style={{ backgroundColor: editing ? '#52c41a' : '#333', borderColor: editing ? '#52c41a' : '#555', color: 'white' }}
                    >
                      {editing ? 'Cancel' : 'Edit'}
                    </Button>
                  </div>
                }
                style={{ backgroundColor: '#1f1f1f', border: '1px solid #333' }}
                bodyStyle={{ color: 'white' }}
              >
                <Form
                  form={form}
                  layout="vertical"
                  onFinish={handleSave}
                  initialValues={userInfo}
                >
                  <Row gutter={[16, 16]}>
                    <Col xs={24} sm={12}>
                      <Form.Item 
                        label={<span style={{ color: 'white' }}>Full Name</span>} 
                        name="name"
                      >
                        <Input 
                          prefix={<UserOutlined />}
                          disabled={!editing}
                          style={{ backgroundColor: '#333', borderColor: '#555', color: 'white' }}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item 
                        label={<span style={{ color: 'white' }}>Email</span>} 
                        name="email"
                      >
                        <Input 
                          prefix={<MailOutlined />}
                          disabled={!editing}
                          style={{ backgroundColor: '#333', borderColor: '#555', color: 'white' }}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item 
                        label={<span style={{ color: 'white' }}>Phone</span>} 
                        name="phone"
                      >
                        <Input 
                          prefix={<PhoneOutlined />}
                          disabled={!editing}
                          style={{ backgroundColor: '#333', borderColor: '#555', color: 'white' }}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item 
                        label={<span style={{ color: 'white' }}>Language</span>} 
                        name="language"
                      >
                        <Select 
                          disabled={!editing}
                          style={{ color: 'white' }}
                          dropdownStyle={{ backgroundColor: '#333' }}
                        >
                          <Option value="English">English</Option>
                          <Option value="Spanish">Spanish</Option>
                          <Option value="French">French</Option>
                          <Option value="German">German</Option>
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col xs={24}>
                      <Form.Item 
                        label={<span style={{ color: 'white' }}>Address</span>} 
                        name="address"
                      >
                        <Input 
                          prefix={<HomeOutlined />}
                          disabled={!editing}
                          style={{ backgroundColor: '#333', borderColor: '#555', color: 'white' }}
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  {editing && (
                    <div style={{ textAlign: 'right', marginTop: '20px' }}>
                      <Button 
                        type="primary" 
                        htmlType="submit"
                        style={{ backgroundColor: '#e50914', borderColor: '#e50914' }}
                      >
                        Save Changes
                      </Button>
                    </div>
                  )}
                </Form>
              </Card>

              {/* Preferences */}
              <Card 
                title={<span style={{ color: 'white' }}>Preferences</span>}
                style={{ backgroundColor: '#1f1f1f', border: '1px solid #333', marginTop: '20px' }}
                bodyStyle={{ color: 'white' }}
              >
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={12}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                      <Text style={{ color: 'white' }}>Autoplay Previews</Text>
                      <Switch 
                        checked={userInfo.autoplay}
                        onChange={(checked) => setUserInfo({...userInfo, autoplay: checked})}
                      />
                    </div>
                  </Col>
                  <Col xs={24} sm={12}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                      <Text style={{ color: 'white' }}>Email Notifications</Text>
                      <Switch 
                        checked={userInfo.notifications}
                        onChange={(checked) => setUserInfo({...userInfo, notifications: checked})}
                      />
                    </div>
                  </Col>
                </Row>
              </Card>

              {/* Security */}
              <Card 
                title={<span style={{ color: 'white' }}>Security</span>}
                style={{ backgroundColor: '#1f1f1f', border: '1px solid #333', marginTop: '20px' }}
                bodyStyle={{ color: 'white' }}
              >
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={12}>
                    <Button 
                      style={{ backgroundColor: '#333', borderColor: '#555', color: 'white', width: '100%' }}
                    >
                      Change Password
                    </Button>
                  </Col>
                  <Col xs={24} sm={12}>
                    <Button 
                      style={{ backgroundColor: '#333', borderColor: '#555', color: 'white', width: '100%' }}
                    >
                      Two-Factor Authentication
                    </Button>
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>
        </div>
      </Content>
    </Layout>
  );
};

export default Profile;