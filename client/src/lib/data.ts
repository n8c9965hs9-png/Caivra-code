import { 
  Users, 
  Activity, 
  AlertTriangle, 
  Heart, 
  Calendar, 
  MessageCircle, 
  Settings, 
  Shield, 
  Clock, 
  MapPin,
  User,
  Bell
} from "lucide-react";

export interface Resident {
  id: string;
  name: string;
  age: number;
  room: string;
  status: 'Stable' | 'At Risk' | 'Critical';
  riskLevel: 'Low' | 'Medium' | 'High';
  lastEvent: string;
  primaryContact: string;
  image: string;
  conditions: string[];
}

export interface Alert {
  id: string;
  type: 'INFO' | 'WARNING' | 'CRITICAL';
  message: string;
  timestamp: string;
  residentId: string;
}

export interface Message {
  id: string;
  sender: string;
  role: 'Family' | 'Caregiver' | 'Admin';
  text: string;
  timestamp: string;
  avatar?: string;
}

export const MOCK_RESIDENTS: Resident[] = [
  {
    id: '1',
    name: 'Maria Serrano',
    age: 78,
    room: '104-B',
    status: 'Stable',
    riskLevel: 'Low',
    lastEvent: '10 mins ago',
    primaryContact: 'Elena Serrano (Daughter)',
    image: 'https://images.unsplash.com/photo-1551185887-15a14d970bdc?w=150&h=150&fit=crop&crop=faces',
    conditions: ['Hypertension', 'Mild Arthritis']
  },
  {
    id: '2',
    name: 'Robert Chen',
    age: 82,
    room: '201-A',
    status: 'At Risk',
    riskLevel: 'High',
    lastEvent: '2 mins ago',
    primaryContact: 'David Chen (Son)',
    image: 'https://images.unsplash.com/photo-1545167622-3a6ac156ad0f?w=150&h=150&fit=crop&crop=faces',
    conditions: ['Alzheimers (Early Stage)', 'Fall Risk']
  },
  {
    id: '3',
    name: 'Sarah Miller',
    age: 75,
    room: '112-C',
    status: 'Stable',
    riskLevel: 'Low',
    lastEvent: '1 hr ago',
    primaryContact: 'James Miller (Spouse)',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=faces',
    conditions: ['Diabetes Type 2']
  },
  {
    id: '4',
    name: 'James Wilson',
    age: 88,
    room: '305-A',
    status: 'Critical',
    riskLevel: 'High',
    lastEvent: 'Just now',
    primaryContact: 'Facility Admin',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=faces',
    conditions: ['Mobility Impaired', 'Heart Condition']
  }
];

export const MOCK_ALERTS: Alert[] = [
  {
    id: '1',
    type: 'CRITICAL',
    message: 'Fall detected in Living Room',
    timestamp: '2 mins ago',
    residentId: '2'
  },
  {
    id: '2',
    type: 'WARNING',
    message: 'Unusual inactivity detected (4 hours)',
    timestamp: '45 mins ago',
    residentId: '4'
  },
  {
    id: '3',
    type: 'INFO',
    message: 'Medication schedule completed',
    timestamp: '2 hours ago',
    residentId: '1'
  },
  {
    id: '4',
    type: 'WARNING',
    message: 'Night-time wandering detected',
    timestamp: '5 hours ago',
    residentId: '2'
  }
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: '1',
    sender: 'Elena Serrano',
    role: 'Family',
    text: 'Hi, just checking in. Did mom eat her lunch today?',
    timestamp: '12:30 PM',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces'
  },
  {
    id: '2',
    sender: 'Nurse Sarah',
    role: 'Caregiver',
    text: 'Yes, she had a good appetite! Ate most of her soup and salad.',
    timestamp: '12:45 PM',
    avatar: 'https://images.unsplash.com/photo-1590650046871-92c887180603?w=150&h=150&fit=crop&crop=faces'
  },
  {
    id: '3',
    sender: 'Elena Serrano',
    role: 'Family',
    text: 'That is great to hear. I will be visiting around 5 PM.',
    timestamp: '1:00 PM',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces'
  }
];

export const FALL_RISK_DATA = [
  { day: 'Mon', score: 12 },
  { day: 'Tue', score: 15 },
  { day: 'Wed', score: 10 },
  { day: 'Thu', score: 45 }, // Spike
  { day: 'Fri', score: 20 },
  { day: 'Sat', score: 15 },
  { day: 'Sun', score: 12 },
];

export const ACTIVITY_DATA = [
  { name: 'Sleep', value: 35, fill: '#8884d8' },
  { name: 'Active', value: 45, fill: '#38E3C4' },
  { name: 'Sedentary', value: 20, fill: '#0B1724' },
];
