import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, Mic, Video, FileAudio, FileVideo } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
        <div className="container flex h-16 items-center px-4 sm:px-8">
          <h1 className="text-2xl font-bold">InterviewLens</h1>
          <nav className="ml-auto flex gap-4">
            <Button variant="ghost" asChild>
              <Link href="/upload">Upload</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          </nav>
        </div>
      </header>
      
      <main className="flex-1">
        <section className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 sm:px-8 flex flex-col items-center text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Elevate Your Interview Skills
            </h2>
            <p className="text-lg text-muted-foreground max-w-[700px] mb-8">
              Upload your interview recordings and get personalized feedback to improve your performance.
              Insights for both interviewees and recruiters.
            </p>
            <Button size="lg" asChild>
              <Link href="/upload">
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      
        <section className="py-12 bg-muted/50">
          <div className="container px-4 sm:px-8">
            <h3 className="text-2xl font-bold text-center mb-12">How It Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <FileVideo className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Upload</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Upload your interview recordings in audio or video format (webm, m4a).</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Mic className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Analyze</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Our AI analyzes your interview, identifying strengths and areas for improvement.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Video className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Improve</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Receive personalized feedback and actionable tips to enhance your interview skills.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24">
          <div className="container px-4 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-6">For Interviewees</h3>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <div className="bg-primary/10 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <ArrowRight className="h-3 w-3 text-primary" />
                    </div>
                    <p>Identify your strengths and showcase them better</p>
                  </li>
                  <li className="flex gap-3">
                    <div className="bg-primary/10 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <ArrowRight className="h-3 w-3 text-primary" />
                    </div>
                    <p>Get actionable tips to improve your weak areas</p>
                  </li>
                  <li className="flex gap-3">
                    <div className="bg-primary/10 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <ArrowRight className="h-3 w-3 text-primary" />
                    </div>
                    <p>Practice with feedback to build confidence</p>
                  </li>
                </ul>
                <Button className="mt-6" asChild>
                  <Link href="/upload">Upload Interview</Link>
                </Button>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-6">For Recruiters</h3>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <div className="bg-primary/10 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <ArrowRight className="h-3 w-3 text-primary" />
                    </div>
                    <p>Discover missed areas in your interview process</p>
                  </li>
                  <li className="flex gap-3">
                    <div className="bg-primary/10 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <ArrowRight className="h-3 w-3 text-primary" />
                    </div>
                    <p>Get suggestions for better questions to ask</p>
                  </li>
                  <li className="flex gap-3">
                    <div className="bg-primary/10 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <ArrowRight className="h-3 w-3 text-primary" />
                    </div>
                    <p>Improve your interviewing skills and candidate assessment</p>
                  </li>
                </ul>
                <Button className="mt-6" asChild>
                  <Link href="/upload">Analyze Interviews</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="border-t py-6">
        <div className="container px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2025 InterviewLens. All rights reserved.</p>
          <div className="flex gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/privacy">Privacy</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/terms">Terms</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/contact">Contact</Link>
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
