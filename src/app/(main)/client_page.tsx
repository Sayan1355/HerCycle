'use client';

import React from 'react';
import { HeartPulse } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function PcosHubPage() {
  return (
    <div className="flex flex-col min-h-screen bg-transparent">
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-4">
            <HeartPulse className="w-12 h-12 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
              PCOS Hub
            </h1>
          </div>
          <p className="text-muted-foreground mt-2 text-lg">
            Your comprehensive resource for PCOS management and support.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Risk Assessment</CardTitle>
              <CardDescription>
                AI-powered PCOS risk prediction based on lab values
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Get personalized risk assessments using advanced machine learning algorithms.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Educational Resources</CardTitle>
              <CardDescription>
                Learn about PCOS symptoms, treatments, and lifestyle management
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Access evidence-based information to better understand your condition.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Community Support</CardTitle>
              <CardDescription>
                Connect with others on similar journeys
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Join our supportive community for shared experiences and advice.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}