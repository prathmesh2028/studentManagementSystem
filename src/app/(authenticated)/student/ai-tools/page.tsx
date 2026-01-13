'use client';

import { useState } from 'react';
import { recommendLearningMaterials, RecommendLearningMaterialsOutput } from '@/ai/flows/recommend-learning-materials';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles, BookOpen, Video, FileQuestion } from 'lucide-react';

const materialIcons = {
  'video': <Video className="h-6 w-6 text-blue-500" />,
  'article': <BookOpen className="h-6 w-6 text-green-500" />,
  'practice quiz': <FileQuestion className="h-6 w-6 text-orange-500" />,
  'default': <BookOpen className="h-6 w-6 text-muted-foreground" />,
};

const getIconForType = (type: string) => {
  const lowerType = type.toLowerCase();
  if (lowerType in materialIcons) {
    return materialIcons[lowerType as keyof typeof materialIcons];
  }
  return materialIcons['default'];
};


export default function StudentAIToolsPage() {
  const [recommendations, setRecommendations] = useState<RecommendLearningMaterialsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setRecommendations(null);
    try {
      const result = await recommendLearningMaterials({
        studentId: '1',
        courseName: 'Intro to Computer Science',
        performanceSummary: 'Student is performing well on practical coding assignments but struggles with theoretical concepts like Big O notation and algorithm complexity analysis.',
        learningObjectives: 'Understand fundamental data structures and algorithms. Analyze the time and space complexity of algorithms. Apply algorithmic thinking to solve problems.',
      });
      setRecommendations(result);
    } catch (error) {
      console.error('Failed to get recommendations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">Your Personal AI Tutor</h1>
      
      <Card className="text-center">
        <CardHeader>
          <CardTitle>Personalized Learning Path</CardTitle>
          <CardDescription>Get learning materials recommended by AI based on your recent performance.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGetRecommendations} disabled={isLoading} size="lg">
            {isLoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate My Recommendations
              </>
            )}
          </Button>
        </CardContent>
      </Card>
      
      {isLoading && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="animate-pulse">
                <CardHeader><div className="h-5 w-3/4 bg-muted rounded"></div></CardHeader>
                <CardContent className="space-y-4">
                    <div className="h-4 w-full bg-muted rounded"></div>
                    <div className="h-4 w-5/6 bg-muted rounded"></div>
                    <div className="h-10 w-full bg-muted rounded mt-4"></div>
                </CardContent>
            </Card>
          ))}
        </div>
      )}

      {recommendations && (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Here are your recommendations:</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map((rec, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader className="flex-row items-start gap-4 space-y-0">
                  <div className="flex-shrink-0 pt-1">{getIconForType(rec.type)}</div>
                  <div className="flex-1">
                    <CardTitle className="text-base">{rec.title}</CardTitle>
                    <CardDescription className="capitalize">{rec.type}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <p className="text-sm text-muted-foreground mb-4">{rec.reason}</p>
                  <Button asChild variant="outline">
                    <a href={rec.url} target="_blank" rel="noopener noreferrer">
                      Start Learning
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
