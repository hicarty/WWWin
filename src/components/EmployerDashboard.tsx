'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Sparkles,
  Briefcase,
  Users,
  Video,
  FileText,
  TrendingUp,
  BarChart3,
  Clock,
  CheckCircle,
  Target,
  Award,
  MessageSquare,
  Heart,
  Lightbulb
} from 'lucide-react';

export function EmployerDashboard() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Welcome Hero */}
      <div className="relative overflow-hidden rounded-3xl p-8 md:p-12 text-slate-900" style={{ background: 'linear-gradient(135deg, #E39B82 0%, #EFEDE7 50%, #EDBCC4 100%)' }}>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#E39B82]" />
            </div>
            <span className="text-sm font-medium text-slate-700">Pearl AI for Employers</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Welcome back, TechForward!</h1>
          <p className="text-lg text-slate-700 mb-6 max-w-xl">
            <span className="font-semibold text-[#E39B82]">32 talented returners</span> match your open roles. Pearl has identified what they truly bring beyond their CVs.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" className="bg-white text-[#E39B82] hover:bg-white/90 shadow-md">
              <Sparkles className="w-4 h-4 mr-2" />
              Build Role with Pearl
            </Button>
            <Button size="lg" variant="outline" className="border-slate-700 text-slate-700 hover:bg-white/20">
              View Talent Pool
            </Button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#EDBCC4]/30 rounded-full blur-3xl" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-2 border-[#E39B82]/30 hover:border-[#E39B82] transition-colors bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Active Roles</span>
              <Briefcase className="w-5 h-5 text-[#E39B82]" />
            </div>
            <div className="text-3xl font-bold text-slate-900">6</div>
            <p className="text-sm text-slate-600 mt-1">Returner-ready positions</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-[#E39B82]/30 hover:border-[#E39B82] transition-colors bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Matched Returners</span>
              <Users className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-slate-900">156</div>
            <p className="text-sm text-green-600 mt-1">+18% this month</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-[#E39B82]/30 hover:border-[#E39B82] transition-colors bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Interviews</span>
              <Video className="w-5 h-5 text-[#EDBCC4]" />
            </div>
            <div className="text-3xl font-bold text-slate-900">8</div>
            <p className="text-sm text-slate-600 mt-1">This week</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-[#E39B82]/30 hover:border-[#E39B82] transition-colors bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Returner Success</span>
              <Award className="w-5 h-5 text-[#E39B82]" />
            </div>
            <div className="text-3xl font-bold text-slate-900">94%</div>
            <p className="text-sm text-[#E39B82] mt-1">Retention rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="talent" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid bg-[#EFEDE7]">
          <TabsTrigger value="talent" className="data-[state=active]:bg-white data-[state=active]:text-[#E39B82]">Pearl Matches</TabsTrigger>
          <TabsTrigger value="roles" className="data-[state=active]:bg-white data-[state=active]:text-[#E39B82]">Active Roles</TabsTrigger>
          <TabsTrigger value="insights" className="data-[state=active]:bg-white data-[state=active]:text-[#E39B82]">Pearl Insights</TabsTrigger>
          <TabsTrigger value="interviews" className="data-[state=active]:bg-white data-[state=active]:text-[#E39B82]">Interviews</TabsTrigger>
        </TabsList>

        {/* Pearl Matches Tab */}
        <TabsContent value="talent" className="space-y-4">
          <Card className="border-2 border-[#E39B82]/30 bg-white">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#E39B82]" />
                    Pearl-Matched Returners
                  </CardTitle>
                  <CardDescription>Living profiles beyond the CV - what Pearl discovered</CardDescription>
                </div>
                <Button className="bg-[#E39B82] hover:bg-[#E39B82]/90 text-white">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Ask Pearl
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  name: 'Sarah Mitchell',
                  role: 'Marketing Manager',
                  match: 96,
                  break: '3 years',
                  previous: 'Brand Manager at Unilever',
                  pearlInsight: 'Developed crisis management skills during career break. Strong strategic thinker with enhanced empathy.',
                  skills: ['Strategic Planning', 'Team Leadership', 'Crisis Management']
                },
                {
                  name: 'Emma Thompson',
                  role: 'Operations Lead',
                  match: 94,
                  break: '4 years',
                  previous: 'Operations Manager at Amazon',
                  pearlInsight: 'Exceptional multi-tasking abilities. Built community network of 200+ parents. Natural leader.',
                  skills: ['Process Optimization', 'Community Building', 'Project Management']
                },
                {
                  name: 'Priya Patel',
                  role: 'Finance Director',
                  match: 92,
                  break: '2 years',
                  previous: 'Senior Analyst at KPMG',
                  pearlInsight: 'Maintained professional certifications during break. Volunteer treasurer for charity. Detail-oriented.',
                  skills: ['Financial Analysis', 'Risk Management', 'Compliance']
                },
              ].map((candidate, i) => (
                <div key={i} className="p-5 rounded-xl bg-[#EFEDE7] hover:bg-[#EDBCC4]/20 transition-colors">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-14 h-14 border-2 border-white">
                      <AvatarFallback className="bg-gradient-to-br from-[#EDBCC4] to-[#E39B82] text-white text-lg">
                        {candidate.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="font-semibold text-slate-900 text-lg">{candidate.name}</h3>
                        <Badge className="bg-[#E39B82] text-white">
                          {candidate.match}% Match
                        </Badge>
                        <Badge variant="secondary" className="bg-[#EDBCC4]/30 text-slate-700">
                          <Heart className="w-3 h-3 mr-1" />
                          {candidate.break} career break
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">Previously: {candidate.previous}</p>

                      <div className="p-3 rounded-lg bg-white border border-[#EDBCC4]/30 mb-3">
                        <div className="flex items-start gap-2">
                          <Sparkles className="w-4 h-4 text-[#E39B82] mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="text-xs font-medium text-[#E39B82]">Pearl's Insight</span>
                            <p className="text-sm text-slate-700">{candidate.pearlInsight}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {candidate.skills.map((skill, j) => (
                          <Badge key={j} variant="outline" className="border-[#E39B82]/50 text-slate-600 text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button size="sm" className="bg-[#E39B82] hover:bg-[#E39B82]/90 text-white">View Profile</Button>
                      <Button size="sm" variant="outline" className="border-[#E39B82] text-[#E39B82]">Schedule</Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Active Roles Tab */}
        <TabsContent value="roles" className="space-y-4">
          <Card className="border-2 border-[#E39B82]/30 bg-white">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Active Returner-Ready Roles</CardTitle>
                <Button className="bg-[#E39B82] hover:bg-[#E39B82]/90 text-white">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Create with Pearl
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { title: 'Marketing Manager', applicants: 45, matches: 12, flexibility: 'Hybrid, Flexible hours', status: 'Active', pearlScore: 94 },
                { title: 'Operations Lead', applicants: 38, matches: 8, flexibility: 'Remote, Part-time available', status: 'Active', pearlScore: 91 },
                { title: 'Finance Director', applicants: 29, matches: 6, flexibility: 'Hybrid, School hours', status: 'Active', pearlScore: 88 },
                { title: 'HR Business Partner', applicants: 52, matches: 15, flexibility: 'Flexible, Job share', status: 'Active', pearlScore: 96 },
              ].map((job, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-[#EFEDE7] hover:bg-[#EDBCC4]/20 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-slate-900">{job.title}</h3>
                      <Badge className="bg-green-100 text-green-700">
                        {job.status}
                      </Badge>
                      <Badge variant="secondary" className="bg-[#E39B82]/20 text-[#E39B82]">
                        <Sparkles className="w-3 h-3 mr-1" />
                        Pearl Score: {job.pearlScore}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {job.applicants} applicants
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="w-4 h-4 text-[#E39B82]" />
                        {job.matches} Pearl matches
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {job.flexibility}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="border-[#E39B82] text-[#E39B82]">Edit</Button>
                    <Button size="sm" className="bg-[#E39B82] hover:bg-[#E39B82]/90 text-white">View Matches</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Pearl Insights Tab */}
        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="border-2 border-[#EDBCC4]/50 bg-white">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Heart className="w-5 h-5 text-[#E39B82]" />
                  Returner Readiness
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">Flexible Policies</span>
                      <span className="text-sm font-bold text-green-600">Excellent</span>
                    </div>
                    <Progress value={95} className="h-2" style={{ backgroundColor: '#EFEDE7' }} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">Onboarding Support</span>
                      <span className="text-sm font-bold text-[#E39B82]">Good</span>
                    </div>
                    <Progress value={78} className="h-2" style={{ backgroundColor: '#EFEDE7' }} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">Mentorship Program</span>
                      <span className="text-sm font-bold text-[#E39B82]">Active</span>
                    </div>
                    <Progress value={88} className="h-2" style={{ backgroundColor: '#EFEDE7' }} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-[#E39B82]/50 bg-white">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-[#E39B82]" />
                  What Returners Want
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">Flexible Hours</span>
                      <span className="text-sm font-bold text-[#E39B82]">89%</span>
                    </div>
                    <Progress value={89} className="h-2" style={{ backgroundColor: '#EFEDE7' }} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">Supportive Culture</span>
                      <span className="text-sm font-bold text-[#E39B82]">94%</span>
                    </div>
                    <Progress value={94} className="h-2" style={{ backgroundColor: '#EFEDE7' }} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">Growth Path</span>
                      <span className="text-sm font-bold text-[#E39B82]">76%</span>
                    </div>
                    <Progress value={76} className="h-2" style={{ backgroundColor: '#EFEDE7' }} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-200 bg-white">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-600" />
                  Your Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="relative inline-flex items-center justify-center w-32 h-32">
                    <svg className="transform -rotate-90 w-32 h-32">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="#EFEDE7"
                        strokeWidth="8"
                        fill="transparent"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="#E39B82"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={`${2 * Math.PI * 56}`}
                        strokeDashoffset={`${2 * Math.PI * 56 * (1 - 0.23)}`}
                      />
                    </svg>
                    <span className="absolute text-3xl font-bold text-slate-900">23</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#E39B82]">Returners Hired</p>
                    <p className="text-xs text-slate-600 mt-1">Through Her Momentum this year</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-2 border-[#EDBCC4]/30 bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#E39B82]" />
                Pearl's Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  type: 'success',
                  title: 'Strong Flexible Working Culture',
                  description: 'Your policies align well with what returners prioritize. 89% of matched candidates value your hybrid options.',
                  icon: CheckCircle,
                  color: 'text-green-500'
                },
                {
                  type: 'insight',
                  title: 'Hidden Talent Pool',
                  description: 'Pearl identified 12 candidates with transferable skills from career breaks - project management, crisis handling, multi-stakeholder coordination.',
                  icon: Lightbulb,
                  color: 'text-[#E39B82]'
                },
                {
                  type: 'suggestion',
                  title: 'Consider Phased Returns',
                  description: 'Adding a phased return option could increase your candidate pool by 34%. Many returners prefer gradual reintegration.',
                  icon: Target,
                  color: 'text-blue-500'
                },
                {
                  type: 'success',
                  title: 'High Retention Rate',
                  description: 'Your returner hires have 94% retention vs 78% industry average. Your supportive onboarding is working.',
                  icon: Award,
                  color: 'text-green-500'
                },
              ].map((insight, i) => {
                const Icon = insight.icon;
                return (
                  <div key={i} className="flex gap-4 p-4 rounded-lg bg-[#EFEDE7] hover:bg-[#EDBCC4]/20 transition-colors">
                    <div className={`w-10 h-10 rounded-lg bg-white flex items-center justify-center flex-shrink-0 ${insight.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 mb-1">{insight.title}</h4>
                      <p className="text-sm text-slate-600">{insight.description}</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Interviews Tab */}
        <TabsContent value="interviews" className="space-y-4">
          <Card className="border-2 border-[#E39B82]/30 bg-white">
            <CardHeader>
              <CardTitle>Scheduled Interviews</CardTitle>
              <CardDescription>Connect with talented returners</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { candidate: 'Sarah Mitchell', role: 'Marketing Manager', date: 'Today, 2:00 PM', interviewer: 'Jane Smith', pearlPrep: true },
                { candidate: 'Emma Thompson', role: 'Operations Lead', date: 'Tomorrow, 10:00 AM', interviewer: 'Mark Johnson', pearlPrep: true },
                { candidate: 'Priya Patel', role: 'Finance Director', date: 'Jan 3, 3:00 PM', interviewer: 'Lisa Chen', pearlPrep: false },
                { candidate: 'Rachel Green', role: 'HR Business Partner', date: 'Jan 4, 11:00 AM', interviewer: 'Jane Smith', pearlPrep: true },
              ].map((interview, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-[#EDBCC4]/30 hover:border-[#E39B82] transition-colors bg-white">
                  <div className="w-12 h-12 rounded-lg bg-[#EDBCC4]/30 flex items-center justify-center">
                    <Video className="w-6 h-6 text-[#E39B82]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-slate-900">{interview.candidate}</h4>
                      {interview.pearlPrep && (
                        <Badge variant="secondary" className="bg-[#E39B82]/20 text-[#E39B82] text-xs">
                          <Sparkles className="w-3 h-3 mr-1" />
                          Pearl Brief Ready
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-slate-600">{interview.role}</p>
                    <p className="text-sm text-[#E39B82] font-medium mt-1">
                      {interview.date} • Interviewer: {interview.interviewer}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="border-[#E39B82] text-[#E39B82]">
                      <Sparkles className="w-4 h-4 mr-1" />
                      Pearl Brief
                    </Button>
                    <Button size="sm" className="bg-[#E39B82] hover:bg-[#E39B82]/90 text-white">
                      <Video className="w-4 h-4 mr-1" />
                      Join Call
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-2 border-[#EDBCC4]/30 bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-[#E39B82]" />
                  Interview Success
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Completion Rate</span>
                    <span className="text-sm font-bold text-green-600">96%</span>
                  </div>
                  <Progress value={96} className="h-2" style={{ backgroundColor: '#EFEDE7' }} />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Candidate Satisfaction</span>
                    <span className="text-sm font-bold text-[#E39B82]">4.9/5.0</span>
                  </div>
                  <Progress value={98} className="h-2" style={{ backgroundColor: '#EFEDE7' }} />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Offer Acceptance</span>
                    <span className="text-sm font-bold text-[#E39B82]">87%</span>
                  </div>
                  <Progress value={87} className="h-2" style={{ backgroundColor: '#EFEDE7' }} />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-[#EDBCC4]/30 bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#E39B82]" />
                  Pending Offers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { candidate: 'Sarah Mitchell', role: 'Marketing Manager', status: 'Offer Sent', daysAgo: 2 },
                  { candidate: 'Emma Thompson', role: 'Operations Lead', status: 'Negotiating', daysAgo: 5 },
                ].map((offer, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-[#EFEDE7]">
                    <FileText className="w-5 h-5 text-[#E39B82]" />
                    <div className="flex-1">
                      <h5 className="font-semibold text-sm text-slate-900">{offer.candidate}</h5>
                      <p className="text-xs text-slate-600">{offer.role} • {offer.daysAgo} days ago</p>
                    </div>
                    <Badge variant={offer.status === 'Offer Sent' ? 'default' : 'secondary'} className={offer.status === 'Offer Sent' ? 'bg-[#E39B82]' : 'bg-[#EDBCC4]/50 text-slate-700'}>
                      {offer.status}
                    </Badge>
                  </div>
                ))}
                <Button className="w-full bg-[#E39B82] hover:bg-[#E39B82]/90 text-white" variant="outline">View All Offers</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
