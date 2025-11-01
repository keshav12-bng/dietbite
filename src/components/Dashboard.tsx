import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, Apple, Target, TrendingUp, ChefHat, ShoppingBag } from "lucide-react";

interface DashboardProps {
  userProfile: any;
  onGenerateMealPlan: () => void;
}

const Dashboard = ({ userProfile, onGenerateMealPlan }: DashboardProps) => {
  // Calculate BMR using Mifflin-St Jeor equation
  const calculateBMR = () => {
    const weight = parseFloat(userProfile.weight);
    const height = parseFloat(userProfile.height);
    const age = parseFloat(userProfile.age);
    const isMale = userProfile.gender === "male";

    if (isMale) {
      return 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      return 10 * weight + 6.25 * height - 5 * age - 161;
    }
  };

  // Calculate TDEE based on activity level
  const calculateTDEE = () => {
    const bmr = calculateBMR();
    const activityMultipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      very: 1.725,
    };
    return Math.round(bmr * (activityMultipliers[userProfile.activityLevel] || 1.2));
  };

  // Adjust calories based on goal
  const calculateTargetCalories = () => {
    const tdee = calculateTDEE();
    const adjustments: Record<string, number> = {
      loss: -500,
      maintain: 0,
      gain: 500,
      muscle: 300,
    };
    return tdee + (adjustments[userProfile.goal] || 0);
  };

  const targetCalories = calculateTargetCalories();
  const bmi = (parseFloat(userProfile.weight) / Math.pow(parseFloat(userProfile.height) / 100, 2)).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {userProfile.name}! 👋</h1>
          <p className="text-muted-foreground">Here's your personalized nutrition dashboard</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Target Calories</p>
              <p className="text-2xl font-bold text-foreground">{targetCalories}</p>
              <p className="text-xs text-muted-foreground">kcal/day</p>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Activity className="w-5 h-5 text-accent" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">BMI</p>
              <p className="text-2xl font-bold text-foreground">{bmi}</p>
              <p className="text-xs text-muted-foreground">Body Mass Index</p>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                <Apple className="w-5 h-5 text-success" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Current Weight</p>
              <p className="text-2xl font-bold text-foreground">{userProfile.weight}</p>
              <p className="text-xs text-muted-foreground">kg</p>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Goal</p>
              <p className="text-2xl font-bold text-foreground capitalize">{userProfile.goal.replace('_', ' ')}</p>
              <p className="text-xs text-muted-foreground">Your target</p>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Meal Plan Card */}
          <Card className="lg:col-span-2 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <ChefHat className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">AI Meal Planner</h2>
                <p className="text-muted-foreground">Get your personalized diet plan</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm font-medium text-foreground mb-2">What you'll get:</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Complete {userProfile.mealsPerDay}-meal plan with Indian foods
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Nutritional breakdown for every meal
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Recipes and preparation tips
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {userProfile.cuisine.charAt(0).toUpperCase() + userProfile.cuisine.slice(1)} Indian cuisine focus
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Daily Protein</p>
                  <p className="text-lg font-semibold text-foreground">{Math.round(parseFloat(userProfile.weight) * 1.6)}g</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Daily Carbs</p>
                  <p className="text-lg font-semibold text-foreground">{Math.round(targetCalories * 0.5 / 4)}g</p>
                </div>
              </div>
            </div>

            <Button 
              onClick={onGenerateMealPlan} 
              className="w-full bg-gradient-to-r from-primary to-primary-glow shadow-lg"
              size="lg"
            >
              Generate My Meal Plan
            </Button>
          </Card>

          {/* Side Cards */}
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground">Activity Level</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Your current activity: <span className="font-medium text-foreground capitalize">{userProfile.activityLevel}</span>
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Update Activity
              </Button>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-success" />
                </div>
                <h3 className="font-semibold text-foreground">Quick Actions</h3>
              </div>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  View Grocery List
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  Log Today's Meal
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  Track Progress
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <h3 className="font-semibold text-foreground mb-2">💡 Pro Tip</h3>
              <p className="text-sm text-muted-foreground">
                Consistency is key! Try to log your meals daily for best results and accurate tracking.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
