import { useState, useEffect } from 'react';
import { Droplets, Sparkles, Users, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface StatusUpdate {
  type: 'water' | 'cleanliness' | 'crowd' | 'condition';
  value: 'good' | 'fair' | 'poor';
  timestamp: number;
  userName?: string;
}

interface ParkStatusData {
  parkId: string;
  updates: StatusUpdate[];
}

interface ParkStatusProps {
  parkId: string;
}

const statusOptions = [
  { 
    id: 'water' as const, 
    icon: Droplets, 
    label: 'Water Fountain',
    options: [
      { value: 'good' as const, label: 'Working', color: 'bg-green-100 text-green-800' },
      { value: 'fair' as const, label: 'Slow', color: 'bg-yellow-100 text-yellow-800' },
      { value: 'poor' as const, label: 'Broken', color: 'bg-red-100 text-red-800' },
    ]
  },
  { 
    id: 'cleanliness' as const, 
    icon: Sparkles, 
    label: 'Cleanliness',
    options: [
      { value: 'good' as const, label: 'Clean', color: 'bg-green-100 text-green-800' },
      { value: 'fair' as const, label: 'OK', color: 'bg-yellow-100 text-yellow-800' },
      { value: 'poor' as const, label: 'Dirty', color: 'bg-red-100 text-red-800' },
    ]
  },
  { 
    id: 'crowd' as const, 
    icon: Users, 
    label: 'Crowd Level',
    options: [
      { value: 'good' as const, label: 'Empty', color: 'bg-green-100 text-green-800' },
      { value: 'fair' as const, label: 'Moderate', color: 'bg-yellow-100 text-yellow-800' },
      { value: 'poor' as const, label: 'Crowded', color: 'bg-red-100 text-red-800' },
    ]
  },
  { 
    id: 'condition' as const, 
    icon: CheckCircle2, 
    label: 'Overall Condition',
    options: [
      { value: 'good' as const, label: 'Excellent', color: 'bg-green-100 text-green-800' },
      { value: 'fair' as const, label: 'Good', color: 'bg-yellow-100 text-yellow-800' },
      { value: 'poor' as const, label: 'Poor', color: 'bg-red-100 text-red-800' },
    ]
  },
];

export default function ParkStatus({ parkId }: ParkStatusProps) {
  const [statusData, setStatusData] = useState<ParkStatusData>({ parkId, updates: [] });
  const [submitting, setSubmitting] = useState<string | null>(null);
  const [recentUpdate, setRecentUpdate] = useState<string | null>(null);

  // Load status data from localStorage
  useEffect(() => {
    const storageKey = `parkStatus_${parkId}`;
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as ParkStatusData;
        setStatusData(parsed);
      } catch (error) {
        console.error('Error parsing park status:', error);
      }
    }
  }, [parkId]);

  // Save status data to localStorage
  const saveStatus = (newUpdate: StatusUpdate) => {
    const storageKey = `parkStatus_${parkId}`;
    const userProfileKey = 'pawscape_user_profile';
    
    // Get user name if available
    const userProfile = localStorage.getItem(userProfileKey);
    if (userProfile) {
      try {
        const profile = JSON.parse(userProfile);
        newUpdate.userName = profile.userName;
      } catch (error) {
        console.error('Error reading user profile:', error);
      }
    }

    const updatedData: ParkStatusData = {
      parkId,
      updates: [newUpdate, ...statusData.updates].slice(0, 20), // Keep last 20 updates
    };
    
    setStatusData(updatedData);
    localStorage.setItem(storageKey, JSON.stringify(updatedData));
    
    // Show success feedback
    setRecentUpdate(newUpdate.type);
    setTimeout(() => setRecentUpdate(null), 2000);
  };

  const handleStatusUpdate = (type: StatusUpdate['type'], value: StatusUpdate['value']) => {
    setSubmitting(type);
    
    // Simulate brief loading
    setTimeout(() => {
      const newUpdate: StatusUpdate = {
        type,
        value,
        timestamp: Date.now(),
      };
      saveStatus(newUpdate);
      setSubmitting(null);
    }, 300);
  };

  const getLatestStatus = (type: StatusUpdate['type']) => {
    return statusData.updates.find(update => update.type === type);
  };

  const formatTimeAgo = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <Card data-testid="card-park-status">
      <CardHeader>
        <CardTitle className="text-lg">Park Status Updates</CardTitle>
        <p className="text-sm text-muted-foreground">Share real-time conditions with the community</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {statusOptions.map((status) => {
          const Icon = status.icon;
          const latestStatus = getLatestStatus(status.id);
          const isSubmitting = submitting === status.id;
          const showSuccess = recentUpdate === status.id;

          return (
            <div key={status.id} className="space-y-2" data-testid={`status-section-${status.id}`}>
              <div className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">{status.label}</span>
              </div>

              {/* Current Status Display */}
              {latestStatus && (
                <div className="flex items-center gap-2 mb-2">
                  <Badge 
                    variant="outline" 
                    className={status.options.find(o => o.value === latestStatus.value)?.color}
                    data-testid={`badge-current-${status.id}`}
                  >
                    {status.options.find(o => o.value === latestStatus.value)?.label}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {formatTimeAgo(latestStatus.timestamp)}
                    {latestStatus.userName && ` by ${latestStatus.userName}`}
                  </span>
                </div>
              )}

              {/* Update Buttons */}
              <div className="flex gap-2">
                {status.options.map((option) => (
                  <Button
                    key={option.value}
                    size="sm"
                    variant="outline"
                    onClick={() => handleStatusUpdate(status.id, option.value)}
                    disabled={isSubmitting}
                    className={`flex-1 text-xs ${showSuccess && latestStatus?.value === option.value ? 'ring-2 ring-primary' : ''}`}
                    data-testid={`button-status-${status.id}-${option.value}`}
                  >
                    {isSubmitting ? '...' : option.label}
                  </Button>
                ))}
              </div>
            </div>
          );
        })}

        {statusData.updates.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No status updates yet. Be the first to share!
          </p>
        )}
      </CardContent>
    </Card>
  );
}
