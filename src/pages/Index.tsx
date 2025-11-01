import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Activity, Apple, ChefHat, Leaf, TrendingUp } from "lucide-react";
import ProfileSetup from "@/components/ProfileSetup";
import Dashboard from "@/components/Dashboard";
import MealPlan from "@/components/MealPlan";
import heroFood from "@/assets/hero-food.jpg";

type AppState = "landing" | "profile" | "dashboard" | "mealplan";

const Index = () => {
  const [appState, setAppState] = useState<AppState>("landing");
  const [userProfile, setUserProfile] = useState<any>(null);

  const handleProfileComplete = (profile: any) => {
    setUserProfile(profile);
    setAppState("dashboard");
  };

  if (appState === "profile") {
    return <ProfileSetup onComplete={handleProfileComplete} />;
  }

  if (appState === "dashboard") {
    return <Dashboard userProfile={userProfile} onGenerateMealPlan={() => setAppState("mealplan")} />;
  }

  if (appState === "mealplan") {
    return <MealPlan userProfile={userProfile} onBack={() => setAppState("dashboard")} />;
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <span className="text-sm font-medium text-primary">🇮🇳 Made for India</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                Your Personal
                <span className="block bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  AI Dietitian
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Get personalized meal plans with Indian foods, calorie tracking, and smart grocery lists—all powered by AI.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={() => setAppState("profile")}
                  className="bg-gradient-to-r from-primary to-primary-glow hover:opacity-90 shadow-lg"
                >
                  Start Your Journey
                </Button>
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={heroFood} 
                alt="Healthy Indian meal spread" 
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need to Eat Healthy
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive diet management designed specifically for Indian lifestyles and food preferences
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 hover:shadow-lg transition-all duration-300 border-border bg-card">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <ChefHat className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">AI Meal Planning</h3>
              <p className="text-muted-foreground">
                Get personalized meal plans with authentic Indian recipes—chapati, dal, sabzi, and more.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all duration-300 border-border bg-card">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <Activity className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Activity Tracking</h3>
              <p className="text-muted-foreground">
                Track your physical activity and get accurate calorie calculations based on your lifestyle.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all duration-300 border-border bg-card">
              <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mb-4">
                <Apple className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Nutritional Insights</h3>
              <p className="text-muted-foreground">
                Detailed breakdown of calories, protein, carbs, and fats for every meal.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all duration-300 border-border bg-card">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Leaf className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Smart Grocery Lists</h3>
              <p className="text-muted-foreground">
                Auto-generated shopping lists with regional ingredient suggestions.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all duration-300 border-border bg-card">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Progress Tracking</h3>
              <p className="text-muted-foreground">
                Monitor your journey with visual charts and weekly progress reports.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all duration-300 border-border bg-card">
              <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mb-4">
                <Activity className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Regional Preferences</h3>
              <p className="text-muted-foreground">
                Choose from North Indian, South Indian, and other regional cuisines.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ background: "var(--gradient-primary)" }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Diet?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Start your personalized health journey today with AI-powered nutrition guidance
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => setAppState("profile")}
            className="shadow-xl"
          >
            Get Started Now
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
