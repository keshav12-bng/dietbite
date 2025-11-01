import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, Utensils, ShoppingCart, RefreshCw } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { generateWeeklyMealPlan, calculateDayTotals, generateGroceryList } from "@/utils/mealGenerator";
import { toast } from "sonner";

interface MealPlanProps {
  userProfile: any;
  onBack: () => void;
}

const MealPlan = ({ userProfile, onBack }: MealPlanProps) => {
  const [activeDay, setActiveDay] = useState("monday");
  const [planKey, setPlanKey] = useState(0);

  // Generate meal plan based on user profile
  const weeklyMealPlan = useMemo(() => {
    return generateWeeklyMealPlan(userProfile);
  }, [userProfile, planKey]);

  const currentDayPlan = weeklyMealPlan[activeDay];
  const dayTotals = calculateDayTotals(currentDayPlan);
  const groceryList = useMemo(() => generateGroceryList(weeklyMealPlan), [weeklyMealPlan]);

  const handleRegenerate = () => {
    setPlanKey(prev => prev + 1);
    toast.success("Meal plan regenerated with new variety!");
  };

  const getMealIcon = (mealType: string) => {
    const colors = {
      breakfast: "bg-primary/10 text-primary",
      snack1: "bg-accent/10 text-accent",
      lunch: "bg-success/10 text-success",
      snack2: "bg-accent/10 text-accent",
      dinner: "bg-primary/10 text-primary",
    };
    return colors[mealType as keyof typeof colors] || "bg-primary/10 text-primary";
  };

  const getMealLabel = (mealType: string) => {
    const labels = {
      breakfast: "Breakfast",
      snack1: "Morning Snack",
      lunch: "Lunch",
      snack2: "Evening Snack",
      dinner: "Dinner",
    };
    return labels[mealType as keyof typeof labels] || mealType;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Your Personalized Meal Plan</h1>
              <p className="text-muted-foreground">AI-generated plan based on your profile and goals</p>
            </div>
            <Button variant="outline" className="gap-2" onClick={handleRegenerate}>
              <RefreshCw className="w-4 h-4" />
              Regenerate
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Total Calories</p>
            <p className="text-2xl font-bold text-foreground">{dayTotals.calories}</p>
            <p className="text-xs text-muted-foreground">kcal/day</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Protein</p>
            <p className="text-2xl font-bold text-foreground">{dayTotals.protein}g</p>
            <p className="text-xs text-muted-foreground">daily intake</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Carbs</p>
            <p className="text-2xl font-bold text-foreground">{dayTotals.carbs}g</p>
            <p className="text-xs text-muted-foreground">daily intake</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Fats</p>
            <p className="text-2xl font-bold text-foreground">{dayTotals.fats}g</p>
            <p className="text-xs text-muted-foreground">daily intake</p>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="meals" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="meals">Meal Details</TabsTrigger>
            <TabsTrigger value="grocery">Grocery List</TabsTrigger>
          </TabsList>

          <TabsContent value="meals" className="space-y-6">
            {/* Day Selector */}
            <Card className="p-4">
              <div className="flex gap-2 overflow-x-auto">
                {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                  <Button
                    key={day}
                    variant={activeDay === day.toLowerCase() ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveDay(day.toLowerCase())}
                    className="whitespace-nowrap"
                  >
                    {day}
                  </Button>
                ))}
              </div>
            </Card>

            {/* Meal Cards */}
            <div className="space-y-6">
              {Object.entries(currentDayPlan).map(([mealType, meal]: [string, any]) => (
                <Card key={mealType} className="p-6 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getMealIcon(mealType)}`}>
                        <Utensils className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">{meal.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <Clock className="w-4 h-4" />
                          {meal.time} • {getMealLabel(mealType)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{meal.calories}</p>
                      <p className="text-xs text-muted-foreground">kcal</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="p-3 bg-muted/50 rounded-lg text-center">
                      <p className="text-sm text-muted-foreground">Protein</p>
                      <p className="text-lg font-semibold text-foreground">{meal.protein}g</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg text-center">
                      <p className="text-sm text-muted-foreground">Carbs</p>
                      <p className="text-lg font-semibold text-foreground">{meal.carbs}g</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg text-center">
                      <p className="text-sm text-muted-foreground">Fats</p>
                      <p className="text-lg font-semibold text-foreground">{meal.fats}g</p>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-sm font-medium text-foreground mb-2">Ingredients:</p>
                    <div className="flex flex-wrap gap-2">
                      {meal.ingredients.map((ingredient: string, idx: number) => (
                        <span key={idx} className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="grocery" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <ShoppingCart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Weekly Grocery List</h2>
                  <p className="text-muted-foreground">All ingredients you'll need for your meal plan</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {groceryList.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                    <input type="checkbox" className="w-5 h-5 rounded border-border" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t">
                <Button className="w-full bg-gradient-to-r from-primary to-primary-glow">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Send to Grocery App
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MealPlan;
