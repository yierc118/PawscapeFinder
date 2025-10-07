import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Dog } from 'lucide-react';
import pugImage from '@assets/getty-images-4L0Ie8VmelA-unsplash_1759823902520.jpg';
import corgiImage from '@assets/undine-tackmann-8mxSINYFoSw-unsplash_1759823902523.jpg';
import pawscapeLogo from '@assets/pawscape_logo_1759824563820.png';

interface OnboardingDialogProps {
  open: boolean;
  onComplete: (profile: UserProfile) => void;
}

export interface UserProfile {
  userName: string;
  dogName: string;
  dogAvatar: string;
  onboardingComplete: boolean;
}

const dogAvatars = [
  { id: 'pug', image: pugImage, alt: 'Pug' },
  { id: 'corgi', image: corgiImage, alt: 'Corgi' },
];

export default function OnboardingDialog({ open, onComplete }: OnboardingDialogProps) {
  const [step, setStep] = useState(1);
  const [userName, setUserName] = useState('');
  const [dogName, setDogName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('');

  const handleContinueStep1 = () => {
    if (userName.trim()) {
      setStep(2);
    }
  };

  const handleContinueStep2 = () => {
    if (dogName.trim() && selectedAvatar) {
      setStep(3);
    }
  };

  const handleComplete = async () => {
    // Request location permission
    if ('geolocation' in navigator) {
      try {
        await navigator.geolocation.getCurrentPosition(
          () => {
            // Permission granted, complete onboarding
            completeOnboarding();
          },
          () => {
            // Permission denied, but still complete onboarding
            completeOnboarding();
          }
        );
      } catch (error) {
        // Handle any errors and still complete
        completeOnboarding();
      }
    } else {
      // Geolocation not supported, still complete
      completeOnboarding();
    }
  };

  const completeOnboarding = () => {
    const profile: UserProfile = {
      userName: userName.trim(),
      dogName: dogName.trim(),
      dogAvatar: selectedAvatar,
      onboardingComplete: true,
    };
    onComplete(profile);
  };

  return (
    <Dialog open={open}>
      <DialogContent 
        className="sm:max-w-md"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        {step === 1 && (
          <>
            <DialogTitle className="sr-only">Welcome to Pawscape</DialogTitle>
            <DialogDescription className="sr-only">
              Enter your name to get started
            </DialogDescription>
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">Welcome to Pawscape!</h2>
                <p className="text-muted-foreground">
                  Find the best dog parks in Hong Kong
                </p>
              </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="userName" data-testid="label-user-name">What's your first name?</Label>
                <Input
                  id="userName"
                  placeholder="Enter your name"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleContinueStep1()}
                  autoFocus
                  data-testid="input-user-name"
                />
              </div>

              <Button 
                onClick={handleContinueStep1}
                disabled={!userName.trim()}
                className="w-full"
                data-testid="button-continue-step1"
              >
                Continue
              </Button>
            </div>
          </div>
          </>
        )}

        {step === 2 && (
          <>
            <DialogTitle className="sr-only">Tell us about your pup</DialogTitle>
            <DialogDescription className="sr-only">
              Enter your dog's name and choose a profile picture
            </DialogDescription>
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Dog className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">Tell us about your pup</h2>
                <p className="text-muted-foreground">
                  We'd love to meet your furry friend
                </p>
              </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="dogName" data-testid="label-dog-name">What's your dog's name?</Label>
                <Input
                  id="dogName"
                  placeholder="Enter your dog's name"
                  value={dogName}
                  onChange={(e) => setDogName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && selectedAvatar && handleContinueStep2()}
                  autoFocus
                  data-testid="input-dog-name"
                />
              </div>

              <div className="space-y-2">
                <Label data-testid="label-dog-avatar">Choose a profile picture</Label>
                <div className="grid grid-cols-2 gap-4">
                  {dogAvatars.map((avatar) => (
                    <button
                      key={avatar.id}
                      onClick={() => setSelectedAvatar(avatar.id)}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all hover-elevate active-elevate-2 ${
                        selectedAvatar === avatar.id
                          ? 'border-primary ring-2 ring-primary ring-offset-2'
                          : 'border-border'
                      }`}
                      data-testid={`button-avatar-${avatar.id}`}
                    >
                      <img
                        src={avatar.image}
                        alt={avatar.alt}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <Button 
                onClick={handleContinueStep2}
                disabled={!dogName.trim() || !selectedAvatar}
                className="w-full"
                data-testid="button-continue-step2"
              >
                Continue
              </Button>
            </div>
          </div>
          </>
        )}

        {step === 3 && (
          <>
            <DialogTitle className="sr-only">Location Permission</DialogTitle>
            <DialogDescription className="sr-only">
              Allow location access to find nearby dog parks
            </DialogDescription>
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="w-24 h-24 mx-auto mb-4">
                  <img src={pawscapeLogo} alt="Pawscape" className="w-full h-full object-contain" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">One last thing</h2>
                <p className="text-muted-foreground">
                  We need your location to show you nearby dog parks
                </p>
              </div>

            <div className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <p className="text-sm text-foreground font-medium">Location Permission</p>
                <p className="text-xs text-muted-foreground">
                  Pawscape uses your location to find dog parks near you. You can change this in your browser settings anytime.
                </p>
              </div>

              <Button 
                onClick={handleComplete}
                className="w-full"
                data-testid="button-complete-onboarding"
              >
                Let's Go!
              </Button>
            </div>
          </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
