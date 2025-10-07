import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User, Dog, LogOut } from 'lucide-react';
import { UserProfile } from '@/components/OnboardingDialog';
import BottomNavigation from '@/components/BottomNavigation';
import pugImage from '@assets/getty-images-4L0Ie8VmelA-unsplash_1759823902520.jpg';
import corgiImage from '@assets/undine-tackmann-8mxSINYFoSw-unsplash_1759823902523.jpg';

const STORAGE_KEY = 'pawscape_user_profile';

const dogAvatars: Record<string, string> = {
  pug: pugImage,
  corgi: corgiImage,
};

export default function Profile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const storedProfile = localStorage.getItem(STORAGE_KEY);
    if (storedProfile) {
      try {
        const parsedProfile = JSON.parse(storedProfile) as UserProfile;
        setProfile(parsedProfile);
      } catch (error) {
        console.error('Error parsing profile:', error);
      }
    }
  }, []);

  const handleClearProfile = () => {
    if (confirm('Are you sure you want to clear your profile? This will restart the onboarding process.')) {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    }
  };

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-screen p-4">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
            <User className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground">No profile found</p>
        </div>
      </div>
    );
  }

  const avatarImage = dogAvatars[profile.dogAvatar];

  return (
    <div className="h-screen w-full bg-background overflow-y-auto relative">
      <div className="container max-w-2xl mx-auto p-4 space-y-6 pb-24">
        {/* Header */}
        <div className="pt-4 pb-2">
          <h1 className="text-3xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground mt-1">Your Pawscape account</p>
        </div>

        {/* User Info Card */}
        <Card data-testid="card-user-info">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground" data-testid="text-user-name">
                  {profile.userName}
                </h2>
                <p className="text-sm text-muted-foreground">Dog owner</p>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Dog Profile Card */}
        <Card data-testid="card-dog-info">
          <CardHeader>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Dog className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground" data-testid="text-dog-name">
                  {profile.dogName}
                </h2>
                <p className="text-sm text-muted-foreground">Your pup</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center">
              <Avatar className="w-40 h-40" data-testid="avatar-dog">
                <AvatarImage src={avatarImage} alt={profile.dogName} />
                <AvatarFallback>
                  <Dog className="w-20 h-20 text-muted-foreground" />
                </AvatarFallback>
              </Avatar>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-foreground">Account Settings</h3>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start gap-2"
              onClick={handleClearProfile}
              data-testid="button-clear-profile"
            >
              <LogOut className="w-4 h-4" />
              Clear Profile & Start Over
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation active="profile" />
    </div>
  );
}
