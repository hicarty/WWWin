'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, Sparkles, FileText, Video, Users, MessageSquare, Calendar, Briefcase, Award, Heart, Clock, Star } from 'lucide-react';

export function ReturnerDashboard() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Welcome Hero with Pearl AI */}
      <div className="relative overflow-hidden rounded-3xl p-8 md:p-12 text-slate-900" style={{ background: 'linear-gradient(135deg, #EDBCC4 0%, #EFEDE7 50%, #E39B82 100%)' }}>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#E39B82]" />
            </div>
            <span className="text-sm font-medium text-slate-700">Pearl AI</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Welcome back, Sarah!</h1>
          <p className="text-lg text-slate-700 mb-6 max-w-xl">
            Your momentum is building. You have <span className="font-semibold text-[#E39B82]">8 new opportunities</span> matched to your unique journey and skills.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" className="bg-white text-[#E39B82] hover:bg-white/90 shadow-md">
              <MessageSquare className="w-4 h-4 mr-2" />
              Chat with Pearl
            </Button>
            <Button size="lg" variant="outline" className="border-slate-700 text-slate-700 hover:bg-white/20">
              View Opportunities
            </Button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 w-48 h-48 bg-[#E39B82]/20 rounded-full blur-3xl" />
      </div>

      {/* Pearl AI Living Profile Card */}
      <Card className="border-2 border-[#EDBCC4]/50 bg-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#EDBCC4] to-[#E39B82] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg">Your Living Profile by Pearl</CardTitle>
                <CardDescription>Beyond your CV - your full story</CardDescription>
              </div>
            </div>
            <Badge className="bg-[#E39B82] text-white">85% Complete</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-[#EFEDE7]">
              <h4 className="font-semibold text-sm text-slate-700 mb-2">Skills Pearl Discovered</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-[#EDBCC4]/30 text-slate-700">Crisis Management</Badge>
                <Badge variant="secondary" className="bg-[#EDBCC4]/30 text-slate-700">Multi-tasking Pro</Badge>
                <Badge variant="secondary" className="bg-[#EDBCC4]/30 text-slate-700">Empathy</Badge>
                <Badge variant="secondary" className="bg-[#EDBCC4]/30 text-slate-700">Project Coordination</Badge>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#EFEDE7]">
              <h4 className="font-semibold text-sm text-slate-700 mb-2">Your Journey</h4>
              <p className="text-sm text-slate-600">5 years in Marketing, 3 year career break, ready to return with fresh perspective and enhanced resilience.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#EFEDE7]">
              <h4 className="font-semibold text-sm text-slate-700 mb-2">What You're Looking For</h4>
              <p className="text-sm text-slate-600">Flexible hours, supportive culture, growth opportunities, meaningful work.</p>
            </div>
          </div>
          <Button variant="outline" className="w-full border-[#E39B82] text-[#E39B82] hover:bg-[#E39B82]/10">
            <MessageSquare className="w-4 h-4 mr-2" />
            Continue Conversation with Pearl
          </Button>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-2 border-[#EDBCC4]/30 hover:border-[#EDBCC4] transition-colors bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Profile Views</span>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-slate-900">847</div>
            <p className="text-sm text-green-600 mt-1">+24% this week</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-[#EDBCC4]/30 hover:border-[#EDBCC4] transition-colors bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Matched Opportunities</span>
              <Sparkles className="w-5 h-5 text-[#E39B82]" />
            </div>
            <div className="text-3xl font-bold text-slate-900">8</div>
            <p className="text-sm text-[#E39B82] mt-1">Pearl-curated</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-[#EDBCC4]/30 hover:border-[#EDBCC4] transition-colors bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Applications</span>
              <FileText className="w-5 h-5 text-[#EDBCC4]" />
            </div>
            <div className="text-3xl font-bold text-slate-900">5</div>
            <p className="text-sm text-slate-600 mt-1">Active</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-[#EDBCC4]/30 hover:border-[#EDBCC4] transition-colors bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Interviews</span>
              <Video className="w-5 h-5 text-[#E39B82]" />
            </div>
            <div className="text-3xl font-bold text-slate-900">2</div>
            <p className="text-sm text-[#E39B82] mt-1">Scheduled</p>
          </CardContent>
        </Card>
      </div>

      {/* Pearl-Matched Opportunities */}
      <Card className="border-2 border-[#EDBCC4]/30 bg-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#E39B82]" />
                Pearl-Matched Opportunities
              </CardTitle>
              <CardDescription>Roles from returner-friendly employers, matched to your journey</CardDescription>
            </div>
            <Button variant="ghost" className="text-[#E39B82]">View All</Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { title: 'Marketing Manager', company: 'FlexiCorp', match: 96, salary: '£55k-£70k', location: 'Hybrid - London', returnFriendly: true, flexibility: 'Part-time available' },
            { title: 'Brand Strategist', company: 'MumsBack', match: 94, salary: '£48k-£60k', location: 'Remote', returnFriendly: true, flexibility: 'School hours' },
            { title: 'Communications Lead', company: 'ParentPath', match: 92, salary: '£52k-£65k', location: 'Hybrid - Manchester', returnFriendly: true, flexibility: 'Flexible start' },
          ].map((job, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-[#EFEDE7] hover:bg-[#EDBCC4]/20 transition-colors">
              <div className="flex items-center gap-4 flex-1">
                <Avatar className="w-12 h-12 border-2 border-white">
                  <AvatarFallback className="bg-gradient-to-br from-[#EDBCC4] to-[#E39B82] text-white">
                    {job.company[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-semibold text-slate-900">{job.title}</h3>
                    <Badge className="bg-[#E39B82] text-white text-xs">
                      {job.match}% Match
                    </Badge>
                    {job.returnFriendly && (
                      <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                        <Heart className="w-3 h-3 mr-1" />
                        Returner Friendly
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-slate-600">{job.company} • {job.location}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm font-medium text-slate-700">{job.salary}</span>
                    <Badge variant="outline" className="text-xs border-[#EDBCC4] text-slate-600">
                      <Clock className="w-3 h-3 mr-1" />
                      {job.flexibility}
                    </Badge>
                  </div>
                </div>
              </div>
              <Button className="bg-[#E39B82] hover:bg-[#E39B82]/90 text-white">
                Quick Apply
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Interviews */}
        <Card className="border-2 border-[#EDBCC4]/30 bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#E39B82]" />
              Upcoming Interviews
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { company: 'FlexiCorp', role: 'Marketing Manager', date: 'Tomorrow, 10:00 AM', type: 'Video', prep: 'Pearl prepared tips' },
              { company: 'MumsBack', role: 'Brand Strategist', date: 'Jan 3, 2:00 PM', type: 'Video', prep: 'Pearl prepared tips' },
            ].map((interview, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-[#EDBCC4]/30 hover:border-[#E39B82] transition-colors bg-white">
                <div className="w-10 h-10 rounded-lg bg-[#EDBCC4]/30 flex items-center justify-center">
                  <Video className="w-5 h-5 text-[#E39B82]" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900">{interview.role}</h4>
                  <p className="text-sm text-slate-600">{interview.company}</p>
                  <p className="text-sm text-[#E39B82] font-medium mt-1">{interview.date}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <Button size="sm" variant="outline" className="text-xs border-[#E39B82] text-[#E39B82]">
                    <Sparkles className="w-3 h-3 mr-1" />
                    Prep with Pearl
                  </Button>
                  <Button size="sm" className="bg-[#E39B82] text-white text-xs">Join</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Returner Community */}
        <Card className="border-2 border-[#EDBCC4]/30 bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#E39B82]" />
              Returner Community
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: 'Emily Watson', role: 'Returned to Tech after 4 years', expertise: 'Career Pivot, Confidence Building', available: true },
              { name: 'Priya Sharma', role: 'Marketing Director, Ex-returner', expertise: 'Negotiation, Work-Life Balance', available: true },
              { name: 'Rachel Green', role: 'HR Lead at FlexiCorp', expertise: 'Interview Prep, CV Gaps', available: false },
            ].map((mentor, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-[#EDBCC4]/30 hover:border-[#E39B82] transition-colors bg-white">
                <Avatar className="w-12 h-12 border-2 border-[#EDBCC4]">
                  <AvatarFallback className="bg-gradient-to-br from-[#EDBCC4] to-[#E39B82] text-white">
                    {mentor.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900">{mentor.name}</h4>
                  <p className="text-sm text-slate-600">{mentor.role}</p>
                  <p className="text-xs text-[#E39B82] mt-1">{mentor.expertise}</p>
                </div>
                <Button size="sm" disabled={!mentor.available} className="bg-[#E39B82] text-white">
                  {mentor.available ? 'Connect' : 'Booked'}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Community Events & Profile Strength */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-2 border-[#EDBCC4]/30 bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#E39B82]" />
              Community Events
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { title: 'Confidence After a Career Break', type: 'Workshop', attendees: 156, time: 'Tomorrow, 7:00 PM' },
              { title: 'Negotiating Flexible Working', type: 'Panel Discussion', attendees: 89, time: 'Jan 5, 1:00 PM' },
              { title: 'Your First 90 Days Back', type: 'Masterclass', attendees: 234, time: 'Jan 8, 6:00 PM' },
            ].map((event, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-lg bg-[#EFEDE7] hover:bg-[#EDBCC4]/20 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#EDBCC4]/50 flex items-center justify-center">
                  <Star className="w-5 h-5 text-[#E39B82]" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900">{event.title}</h4>
                  <p className="text-sm text-slate-600">{event.type} • {event.attendees} attending</p>
                  <p className="text-sm text-[#E39B82] font-medium mt-1">{event.time}</p>
                </div>
                <Button size="sm" variant="outline" className="border-[#E39B82] text-[#E39B82]">Join</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-2 border-[#EDBCC4]/30 bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#E39B82]" />
              Your Momentum Score
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Pearl Profile Completion</span>
                <span className="text-sm font-bold text-[#E39B82]">85%</span>
              </div>
              <Progress value={85} className="h-2" style={{ backgroundColor: '#EFEDE7' }} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Skills Verification</span>
                <span className="text-sm font-bold text-[#E39B82]">6/8</span>
              </div>
              <Progress value={75} className="h-2" style={{ backgroundColor: '#EFEDE7' }} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Community Engagement</span>
                <span className="text-sm font-bold text-[#E39B82]">Active</span>
              </div>
              <Progress value={90} className="h-2" style={{ backgroundColor: '#EFEDE7' }} />
            </div>
            <Button className="w-full bg-gradient-to-r from-[#EDBCC4] to-[#E39B82] hover:opacity-90 text-slate-900 font-semibold">
              <Sparkles className="w-4 h-4 mr-2" />
              Continue Building with Pearl
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
