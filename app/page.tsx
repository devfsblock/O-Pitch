import { PitchDeckProvider } from "@/contexts/pitch-deck-context"
import { NavigationHeader } from "@/components/navigation-header"
import { SidebarNavigation } from "@/components/sidebar-navigation"
import { Footer } from "@/components/footer"
import { BottomNavigation } from "@/components/bottom-navigation"
import { VerticalSectionContainer } from "@/components/vertical-section-container"
import { PitchSection } from "@/components/pitch-section"
import { MarketGrowthChart } from "@/components/charts/market-growth-chart"
import { CompetitiveAnalysisTable } from "@/components/charts/competitive-analysis-table"
import { MarketSegmentsPieChart } from "@/components/charts/market-segments-pie-chart"
import { GeographicDistributionChart } from "@/components/charts/geographic-distribution-chart"
import {
  Shield,
  Zap,
  Users,
  TrendingUp,
  Coins,
  Globe,
  Award,
  Building2,
  Mail,
  Layers,
  ExternalLink,
  AlertTriangle,
  DollarSign,
  CheckCircle,
  Brain,
  Clock,
  Target,
  TrendingDown,
  UserX,
  Database,
} from "lucide-react"

// Revenue projection data
const revenueProjectionData = [
  { year: "2026", revenue: 12, dataLabeling: 8.6, platformFees: 2.2, enterprise: 1.2 },
  { year: "2027", revenue: 45, dataLabeling: 32.4, platformFees: 8.1, enterprise: 4.5 },
  { year: "2028", revenue: 120, dataLabeling: 86.4, platformFees: 21.6, enterprise: 12 },
  { year: "2029", revenue: 280, dataLabeling: 201.6, platformFees: 50.4, enterprise: 28 },
  { year: "2030", revenue: 500, dataLabeling: 360, platformFees: 90, enterprise: 50 },
]

// Revenue stream data
const revenueStreamData = [
  { name: "Data Labeling Services", value: 72, color: "#4F6BFE" },
  { name: "Platform Fees", value: 18, color: "#7C3AED" },
  { name: "Enterprise SaaS", value: 10, color: "#06B6D4" },
]

export default function Home() {
  return (
    <PitchDeckProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-200 to-gray-150">
        <NavigationHeader />
        {/* SidebarNavigation is hidden on mobile, visible on tablet and desktop */}
        <div className="hidden md:block">
          <SidebarNavigation />
        </div>
        <Footer />
        <BottomNavigation />
        <main className="main-content-with-sidebar sidebar-close transition-all duration-300 ease-in-out flex items-center justify-center pt-16 sm:pt-24 scroll-smooth">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
            <VerticalSectionContainer>
              {/* Introduction */}
              <PitchSection>
                <div className="backdrop-blur-xl bg-white/70 rounded-3xl p-6 sm:p-8 border border-white/20 shadow-xl mb-8 sm:mb-12 md:mb-16">
                  <div className="flex flex-col items-center justify-center mb-8 sm:mb-12">
                    <img
                      src="/dextool_Rectangle.png"
                      alt="OanicAI Logo"
                      className="max-w-32 sm:max-w-48 w-full h-auto aspect-square object-contain"
                    />

                    <div
                      className="text-center text-xl sm:text-2xl md:text-3xl font-semibold mb-4"
                      style={{
                        background: "linear-gradient(90deg, #0ea5e9, #6366f1, #14b8a6)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        color: "transparent",
                      }}
                    >
                      The Contributor Layer of AI
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-12">
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-4 sm:p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
                      <div className="w-12 h-12 bg-oanic-accent/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        <Coins className="h-6 w-6 text-oanic-accent" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-oanic-dark mb-3">Learn-to-Earn Academy</h3>
                      <p className="text-oanic-gray text-sm leading-relaxed">
                        Learn labeling, get certified, earn $OANIC.
                      </p>
                    </div>

                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-4 sm:p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
                      <div className="w-12 h-12 bg-oanic-primary/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        <Shield className="h-6 w-6 text-oanic-primary" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-oanic-dark mb-3">
                        BNB Greenfield Powered
                      </h3>
                      <p className="text-oanic-gray text-sm leading-relaxed">
                        Decentralized storage, full control, 70% cheaper.
                      </p>
                    </div>
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-4 sm:p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
                      <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        <Zap className="h-6 w-6 text-green-500" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-oanic-dark mb-3">AI-Augmented Labeling</h3>
                      <p className="text-oanic-gray text-sm leading-relaxed">
                        AI speeds labeling, humans ensure precision.
                      </p>
                    </div>
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-4 sm:p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        <TrendingUp className="h-6 w-6 text-blue-500" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-oanic-dark mb-3">99.5% Accuracy</h3>
                      <p className="text-oanic-gray text-sm leading-relaxed">
                        Multi-step checks deliver 99.5% accuracy.
                      </p>
                    </div>

                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-4 sm:p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
                      <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        <Globe className="h-6 w-6 text-purple-500" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-oanic-dark mb-3">
                        NFT Dataset Marketplace
                      </h3>
                      <p className="text-oanic-gray text-sm leading-relaxed">
                        Turn datasets into authentic, monetized NFTs.
                      </p>
                    </div>

                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-4 sm:p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
                      <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        <Users className="h-6 w-6 text-orange-500" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-oanic-dark mb-3">Global Talent Grid</h3>
                      <p className="text-oanic-gray text-sm leading-relaxed">
                        AI pairs tasks with top talent worldwide.
                      </p>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 backdrop-blur-sm bg-oanic-primary/10 text-oanic-primary px-4 sm:px-6 py-3 rounded-full font-medium border border-oanic-primary/20 text-sm sm:text-base">
                      <span>Navigate through the slides to learn more</span>
                      <TrendingUp className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </PitchSection>

              {/* Problem Statement */}
              <PitchSection className="items-start justify-start min-h-0">
                <div className="backdrop-blur-xl bg-gradient-to-br from-oanic-primary/10 to-blue-500/10 rounded-3xl p-6 sm:p-8 border border-white/30 shadow-xl mb-8 sm:mb-12 md:mb-16">
                  <div className="text-center mb-8 sm:mb-12">
                    <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-oanic-dark mb-4">
                      The Problem
                    </h2>
                    <p className="text-lg sm:text-xl text-oanic-gray max-w-3xl mx-auto">
                      The $1.45B AI data labeling market faces critical challenges that limit AI development speed and
                      quality across all stakeholders
                    </p>
                  </div>

                  {/* Core Market Problems */}
                  <div className="grid md:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-16">
                    <div className="space-y-6 sm:space-y-8">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-red-50/90 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0 border border-red-100/60">
                          <AlertTriangle className="h-6 w-6 text-red-600" />
                        </div>
                        <div>
                          <h3 className="font-heading font-semibold text-lg sm:text-xl mb-3">Quality Inconsistency</h3>
                          <p className="text-oanic-gray text-sm sm:text-base">
                            Traditional platforms achieve only 85-90% accuracy due to poor quality control and lack of
                            proper incentives for labelers
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-red-50/90 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0 border border-red-100/60">
                          <DollarSign className="h-6 w-6 text-red-600" />
                        </div>
                        <div>
                          <h3 className="font-heading font-semibold text-lg sm:text-xl mb-3">
                            High Costs & Slow Turnaround
                          </h3>
                          <p className="text-oanic-gray text-sm sm:text-base">
                            Enterprise clients pay $0.10-$2.00 per annotation with 2-4 week delivery times, creating
                            bottlenecks in
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-red-50/90 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0 border border-red-100/60">
                          <Shield className="h-6 w-6 text-red-600" />
                        </div>
                        <div>
                          <h3 className="font-heading font-semibold text-lg sm:text-xl mb-3">Data Ownership Issues</h3>
                          <p className="text-oanic-gray text-sm sm:text-base">
                            Centralized platforms control data with no transparency, limiting monetization opportunities
                            and creating vendor lock-in
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="backdrop-blur-lg bg-white/70 rounded-2xl p-6 sm:p-8 border border-white/40 shadow-lg">
                      <h3 className="font-heading font-semibold text-xl sm:text-2xl mb-4 sm:mb-6">
                        Market Pain Points
                      </h3>
                      <div className="space-y-3 sm:space-y-4">
                        <div className="flex justify-between items-center">
                          <span>Average Accuracy Rate</span>
                          <span className="font-semibold text-red-600">85-90%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Delivery Time</span>
                          <span className="font-semibold text-red-600">2-4 weeks</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Cost per Annotation</span>
                          <span className="font-semibold text-red-600">$0.10-$2.00</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Data Ownership</span>
                          <span className="font-semibold text-red-600">Platform Controlled</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Quality Incentives</span>
                          <span className="font-semibold text-red-600">Minimal</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stakeholder-Specific Pain Points */}
                  <div className="mb-6 sm:mb-8">
                    <h3 className="font-heading font-semibold text-2xl sm:text-3xl text-center mb-8 sm:mb-12 text-oanic-dark">
                      Stakeholder Pain Points
                    </h3>

                    {/* AI Companies & Enterprises */}
                    <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
                      <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 sm:p-8 border border-white/40 shadow-lg">
                        <div className="flex items-center gap-3 mb-4 sm:mb-6">
                          <Building2 className="h-8 w-8 text-blue-600" />
                          <h4 className="font-heading font-semibold text-xl sm:text-2xl text-oanic-dark">
                            AI Companies & Enterprises
                          </h4>
                        </div>
                        <div className="space-y-3 sm:space-y-4">
                          <div className="flex items-start gap-3">
                            <TrendingDown className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Model Performance Degradation</p>
                              <p className="text-sm text-oanic-gray">
                                Poor labeling quality leads to biased, ineffective AI systems and reduced ROI
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Clock className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Development Bottlenecks</p>
                              <p className="text-sm text-oanic-gray">
                                2-4 week labeling cycles delay product launches and competitive advantage
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Shield className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Data Security Concerns</p>
                              <p className="text-sm text-oanic-gray">
                                Sensitive data exposure risks with centralized platforms and distributed workforce
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <DollarSign className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Escalating Costs</p>
                              <p className="text-sm text-oanic-gray">
                                Labor-intensive processes with 60-80% of AI project budgets spent on data preparation
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Data Scientists & ML Engineers */}
                      <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 sm:p-8 border border-white/40 shadow-lg">
                        <div className="flex items-center gap-3 mb-4 sm:mb-6">
                          <Brain className="h-8 w-8 text-purple-600" />
                          <h4 className="font-heading font-semibold text-xl sm:text-2xl text-oanic-dark">
                            Data Scientists & ML Engineers
                          </h4>
                        </div>
                        <div className="space-y-3 sm:space-y-4">
                          <div className="flex items-start gap-3">
                            <Target className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Inconsistent Data Quality</p>
                              <p className="text-sm text-oanic-gray">
                                Lack of standardized frameworks creates dataset inconsistencies and model training
                                issues
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Database className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Limited Dataset Availability</p>
                              <p className="text-sm text-oanic-gray">
                                Scarcity of labeled data for domain-specific tasks and niche applications
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <AlertTriangle className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Annotation Bias & Ambiguity</p>
                              <p className="text-sm text-oanic-gray">
                                Personal views and unclear guidelines lead to inconsistent labeling across annotators
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Zap className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Scaling Difficulties</p>
                              <p className="text-sm text-oanic-gray">
                                Manual processes can't keep pace with growing data volumes and project demands
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Data Labelers & Workforce */}
                    <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                      <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 sm:p-8 border border-white/40 shadow-lg">
                        <div className="flex items-center gap-3 mb-4 sm:mb-6">
                          <Users className="h-8 w-8 text-green-600" />
                          <h4 className="font-heading font-semibold text-xl sm:text-2xl text-oanic-dark">
                            Data Labelers & Workforce
                          </h4>
                        </div>
                        <div className="space-y-3 sm:space-y-4">
                          <div className="flex items-start gap-3">
                            <DollarSign className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Low Compensation & No Incentives</p>
                              <p className="text-sm text-oanic-gray">
                                Minimal pay with no quality-based rewards leading to high turnover rates
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <UserX className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Lack of Career Development</p>
                              <p className="text-sm text-oanic-gray">
                                No clear progression paths or skill development opportunities in traditional platforms
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Brain className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Complex Task Requirements</p>
                              <p className="text-sm text-oanic-gray">
                                Domain-specific tasks require extensive training but offer limited long-term value
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Shield className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">No Data Ownership Rights</p>
                              <p className="text-sm text-oanic-gray">
                                Contributors have no stake in the value created from their labeling work
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Platform Providers */}
                      <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 sm:p-8 border border-white/40 shadow-lg">
                        <div className="flex items-center gap-3 mb-4 sm:mb-6">
                          <Database className="h-8 w-8 text-orange-600" />
                          <h4 className="font-heading font-semibold text-xl sm:text-2xl text-oanic-dark">
                            Platform Providers
                          </h4>
                        </div>
                        <div className="space-y-3 sm:space-y-4">
                          <div className="flex items-start gap-3">
                            <Users className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Workforce Management Challenges</p>
                              <p className="text-sm text-oanic-gray">
                                High churn rates and expensive retraining cycles for specialized annotators
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Target className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Quality Control Overhead</p>
                              <p className="text-sm text-oanic-gray">
                                Manual review processes and expert validation requirements increase operational costs
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Zap className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Scalability Limitations</p>
                              <p className="text-sm text-oanic-gray">
                                Centralized infrastructure struggles with growing data volumes and global workforce
                                coordination
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Building2 className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-oanic-dark">Competitive Pressure</p>
                              <p className="text-sm text-oanic-gray">
                                Race to bottom pricing while maintaining quality standards and profitability
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Impact Summary */}
                  <div className="backdrop-blur-lg bg-gradient-to-r from-red-50/80 to-orange-50/80 rounded-2xl p-6 sm:p-8 border border-red-100/60">
                    <h4 className="font-heading font-semibold text-xl sm:text-2xl text-center mb-4 sm:mb-6 text-oanic-dark">
                      Market Impact Summary
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center">
                      <div>
                        <div className="text-2xl sm:text-3xl font-bold text-red-600 mb-2">$580B</div>
                        <div className="text-oanic-gray text-xs sm:text-sm">
                          Lost AI project value due to poor data quality annually
                        </div>
                      </div>
                      <div>
                        <div className="text-2xl sm:text-3xl font-bold text-red-600 mb-2">67%</div>
                        <div className="text-oanic-gray text-xs sm:text-sm">
                          Of AI projects fail due to data-related issues
                        </div>
                      </div>
                      <div>
                        <div className="text-2xl sm:text-3xl font-bold text-red-600 mb-2">45%</div>
                        <div className="text-oanic-gray text-xs sm:text-sm">
                          Workforce turnover rate in data labeling industry
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </PitchSection>

              {/* Solution */}
              <PitchSection className="mb-8 sm:mb-12">
                <div className="backdrop-blur-xl bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-3xl p-8 border border-white/30 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-heading font-bold text-4xl text-oanic-dark mb-6">The Solution</h2>

                    <div className="backdrop-blur-lg bg-white/70 rounded-2xl p-8 border border-white/40 shadow-lg mb-12">
                      <div className="flex items-center justify-center gap-4 mb-6">
                        <div className="w-16 h-16 bg-gradient-to-br from-oanic-primary to-blue-600 rounded-2xl flex items-center justify-center">
                          <Layers className="h-8 w-8 text-white" />
                        </div>
                        <div className="text-center">
                          <h3 className="font-heading font-bold text-3xl text-oanic-dark">Meet OanicAI</h3>
                          <p className="text-lg text-oanic-gray">Where AI meets human creativity</p>
                        </div>
                      </div>
                      <p className="text-lg text-oanic-gray leading-relaxed text-center max-w-2xl mx-auto mb-8">
                        We're revolutionizing how the world labels data. By connecting brilliant minds globally through
                        blockchain technology, we've created a fair, transparent ecosystem where quality work gets
                        rewarded and AI gets the data it deserves.
                      </p>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-600 mb-2">95%+</div>
                          <div className="text-sm text-oanic-gray">Quality Accuracy</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-600 mb-2">70%</div>
                          <div className="text-sm text-oanic-gray">Cost Reduction</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-600 mb-2">10x</div>
                          <div className="text-sm text-oanic-gray">Faster Delivery</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="backdrop-blur-lg bg-gradient-to-br from-blue-50/80 to-green-50/80 rounded-2xl p-6 border border-blue-100/60 shadow-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <Building2 className="h-6 w-6 text-blue-600" />
                        <h4 className="font-heading font-semibold text-xl text-oanic-dark">For AI Companies</h4>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                          <p className="text-sm text-oanic-gray">95%+ accuracy with blockchain verification</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <TrendingUp className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                          <p className="text-sm text-oanic-gray">10x faster delivery with global workforce</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <DollarSign className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                          <p className="text-sm text-oanic-gray">70% cost reduction, no platform fees</p>
                        </div>
                      </div>
                    </div>

                    <div className="backdrop-blur-lg bg-gradient-to-br from-purple-50/80 to-blue-50/80 rounded-2xl p-6 border border-purple-100/60 shadow-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <Brain className="h-6 w-6 text-purple-600" />
                        <h4 className="font-heading font-semibold text-xl text-oanic-dark">For Data Scientists</h4>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start gap-2">
                          <Target className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                          <p className="text-sm text-oanic-gray">Consistent, high-quality datasets</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Globe className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                          <p className="text-sm text-oanic-gray">Access to diverse, global datasets</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Zap className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                          <p className="text-sm text-oanic-gray">Infinite scalability on demand</p>
                        </div>
                      </div>
                    </div>

                    <div className="backdrop-blur-lg bg-gradient-to-br from-green-50/80 to-yellow-50/80 rounded-2xl p-6 border border-green-100/60 shadow-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <Users className="h-6 w-6 text-green-600" />
                        <h4 className="font-heading font-semibold text-xl text-oanic-dark">For Contributors</h4>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start gap-2">
                          <Coins className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                          <p className="text-sm text-oanic-gray">Fair crypto payments + quality bonuses</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Award className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                          <p className="text-sm text-oanic-gray">Blockchain-verified credentials</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Shield className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                          <p className="text-sm text-oanic-gray">Data ownership rights & royalties</p>
                        </div>
                      </div>
                    </div>

                    <div className="backdrop-blur-lg bg-gradient-to-br from-orange-50/80 to-red-50/80 rounded-2xl p-6 border border-orange-100/60 shadow-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <Database className="h-6 w-6 text-orange-600" />
                        <h4 className="font-heading font-semibold text-xl text-oanic-dark">For Platforms</h4>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start gap-2">
                          <TrendingUp className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                          <p className="text-sm text-oanic-gray">Automated quality control</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Layers className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                          <p className="text-sm text-oanic-gray">Self-scaling infrastructure</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Coins className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                          <p className="text-sm text-oanic-gray">Token economy participation</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Key Features & Advantages */}
                  <div className="mb-12">
                    <h3 className="font-heading font-semibold text-3xl text-center mb-8 text-oanic-dark">
                      Key Features & Advantages
                    </h3>

                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/40 shadow-lg text-center">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Shield className="h-6 w-6 text-blue-600" />
                        </div>
                        <h4 className="font-heading font-semibold text-lg mb-2 text-oanic-dark">Blockchain Security</h4>
                        <p className="text-oanic-gray text-sm">Immutable records and cryptographic protection</p>
                      </div>

                      <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/40 shadow-lg text-center">
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Coins className="h-6 w-6 text-green-600" />
                        </div>
                        <h4 className="font-heading font-semibold text-lg mb-2 text-oanic-dark">Smart Contracts</h4>
                        <p className="text-oanic-gray text-sm">Automated payments and quality verification</p>
                      </div>

                      <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/40 shadow-lg text-center">
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Globe className="h-6 w-6 text-purple-600" />
                        </div>
                        <h4 className="font-heading font-semibold text-lg mb-2 text-oanic-dark">Global Network</h4>
                        <p className="text-oanic-gray text-sm">Worldwide talent with diverse expertise</p>
                      </div>

                      <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/40 shadow-lg text-center">
                        <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Award className="h-6 w-6 text-orange-600" />
                        </div>
                        <h4 className="font-heading font-semibold text-lg mb-2 text-oanic-dark">Quality Incentives</h4>
                        <p className="text-oanic-gray text-sm">Performance-based rewards system</p>
                      </div>

                      <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/40 shadow-lg text-center">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Zap className="h-6 w-6 text-red-600" />
                        </div>
                        <h4 className="font-heading font-semibold text-lg mb-2 text-oanic-dark">
                          Real-Time Processing
                        </h4>
                        <p className="text-oanic-gray text-sm">Parallel processing for rapid delivery</p>
                      </div>

                      <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/40 shadow-lg text-center">
                        <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Target className="h-6 w-6 text-teal-600" />
                        </div>
                        <h4 className="font-heading font-semibold text-lg mb-2 text-oanic-dark">AI-Powered QC</h4>
                        <p className="text-oanic-gray text-sm">Automated inconsistency detection</p>
                      </div>
                    </div>
                  </div>

                  {/* Market Impact & References */}
                  <div className="backdrop-blur-lg bg-gradient-to-r from-green-50/80 to-blue-50/80 rounded-2xl p-6 border border-green-100/60">
                    <h4 className="font-heading font-semibold text-2xl text-center mb-6 text-oanic-dark">
                      Market Transformation
                    </h4>
                    <div className="grid md:grid-cols-4 gap-4 text-center mb-4">
                      <div>
                        <div className="text-2xl font-bold text-green-600 mb-1">$0.7B</div>
                        <div className="text-oanic-gray text-xs">
                          Blockchain AI market 2025
                          <a
                            href="https://blog.tbrc.info/2025/04/blockchain-artificial-intelligence-market-trends-2/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center ml-1 text-blue-600 hover:text-blue-800"
                          >
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600 mb-1">23.2%</div>
                        <div className="text-oanic-gray text-xs">
                          Annual growth rate
                          <a
                            href="https://blog.tbrc.info/2025/04/blockchain-artificial-intelligence-market-trends-2/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center ml-1 text-blue-600 hover:text-blue-800"
                          >
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600 mb-1">30%</div>
                        <div className="text-oanic-gray text-xs">
                          Efficiency improvement
                          <a
                            href="https://smartdev.com/ai-use-cases-in-blockchain/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center ml-1 text-blue-600 hover:text-blue-800"
                          >
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600 mb-1">15%</div>
                        <div className="text-oanic-gray text-xs">
                          Cost reduction
                          <a
                            href="https://smartdev.com/ai-use-cases-in-blockchain/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center ml-1 text-blue-600 hover:text-blue-800"
                          >
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </PitchSection>

              {/* Market Opportunity  */}
              <PitchSection>
                <div className="backdrop-blur-xl bg-gradient-to-br from-indigo-50/80 to-purple-50/80 rounded-3xl p-8 border border-white/30 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-heading font-bold text-4xl mb-4 text-gray-900">Market Opportunity</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                      The AI data labeling market is experiencing explosive growth, driven by increasing AI adoption
                      across industries
                    </p>
                  </div>

                  {/* First row: Market Growth & Market Statistics */}
                  <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-8 border border-white/40 flex flex-col">
                      <h3 className="font-heading font-semibold text-xl mb-6 text-center text-gray-900">Market Growth</h3>
                      <div className="flex-1 flex items-center justify-center">
                        <MarketGrowthChart />
                      </div>
                    </div>
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/40 flex flex-col">
                      <h3 className="font-heading font-semibold text-xl mb-6 text-center text-gray-900">Market Statistics</h3>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold mb-1" style={{ color: "#4F6BFE" }}>
                            $1.45B
                          </div>
                          <div className="text-gray-600 text-sm">2024 Market Size</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold mb-1" style={{ color: "#4F6BFE" }}>
                            31.6%
                          </div>
                          <div className="text-gray-600 text-sm">Annual Growth Rate</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold mb-1" style={{ color: "#4F6BFE" }}>
                            350M
                          </div>
                          <div className="text-gray-600 text-sm">Annotated Datasets</div> run dev
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold mb-1" style={{ color: "#4F6BFE" }}>
                            69%
                          </div>
                          <div className="text-gray-600 text-sm">Outsourced Services</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Second row: Pie charts */}
                  <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-8 border border-white/40 flex flex-col">
                      <h3 className="font-heading font-semibold text-xl mb-6 text-center text-gray-900">
                        Geographic Distribution
                      </h3>
                      <div className="h-80 flex items-center justify-center">
                        <GeographicDistributionChart />
                      </div>
                    </div>
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-8 border border-white/40 flex flex-col">
                      <h3 className="font-heading font-semibold text-xl mb-6 text-center text-gray-900">
                        Market Segments
                      </h3>
                      <div className="h-80 flex items-center justify-center">
                        <MarketSegmentsPieChart />
                      </div>
                    </div>
                  </div>

                  {/* Third: Projected Adoption Curve */}
                  <div className="mb-12">
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-8 border border-white/40">
                      <h3 className="font-heading font-semibold text-2xl mb-6 text-center text-gray-900">
                        Projected Adoption Curve
                      </h3>
                      <div className="h-80 w-full">
                        <div className="relative h-full bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 overflow-hidden">
                          {/* Interactive adoption curve visualization */}
                          <svg viewBox="0 0 800 300" className="w-full h-full">
                            <defs>
                              <linearGradient id="adoptionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#4F6BFE" stopOpacity="0.2" />
                                <stop offset="100%" stopColor="#4F6BFE" stopOpacity="0.8" />
                              </linearGradient>
                              <filter id="glow">
                                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                                <feMerge>
                                  <feMergeNode in="coloredBlur" />
                                  <feMergeNode in="SourceGraphic" />
                                </feMerge>
                              </filter>
                            </defs>

                            {/* Grid lines */}
                            <g stroke="#e5e7eb" strokeWidth="1" opacity="0.3">
                              {[0, 1, 2, 3, 4].map((i) => (
                                <line key={i} x1="80" y1={60 + i * 48} x2="720" y2={60 + i * 48} />
                              ))}
                              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                                <line key={i} x1={80 + i * 107} y1="60" x2={80 + i * 107} y2="252" />
                              ))}
                            </g>

                            {/* Adoption curve with glow effect */}
                            <path
                              d="M 80 240 Q 200 220 320 180 Q 480 120 640 80 Q 680 70 720 60"
                              stroke="#4F6BFE"
                              strokeWidth="4"
                              fill="none"
                              strokeLinecap="round"
                              filter="url(#glow)"
                              className="transition-all duration-300 hover:stroke-width-6"
                            />

                            {/* Fill area under curve */}
                            <path
                              d="M 80 240 Q 200 220 320 180 Q 480 120 640 80 Q 680 70 720 60 L 720 252 L 80 252 Z"
                              fill="url(#adoptionGradient)"
                              className="transition-opacity duration-300 hover:opacity-80"
                            />

                            {/* Interactive data points */}
                            {[
                              { x: 80, y: 240, year: "2024", value: "15%" },
                              { x: 187, y: 200, year: "2025", value: "28%" },
                              { x: 294, y: 160, year: "2026", value: "45%" },
                              { x: 401, y: 120, year: "2027", value: "62%" },
                              { x: 508, y: 90, year: "2028", value: "78%" },
                              { x: 615, y: 70, year: "2029", value: "89%" },
                              { x: 720, y: 60, year: "2030", value: "95%" },
                            ].map((point, i) => (
                              <g key={i} className="cursor-pointer transition-transform duration-200 hover:scale-110">
                                <circle
                                  cx={point.x}
                                  cy={point.y}
                                  r="8"
                                  fill="#4F6BFE"
                                  stroke="white"
                                  strokeWidth="3"
                                  className="drop-shadow-lg hover:drop-shadow-xl transition-all duration-200"
                                />
                                <circle cx={point.x} cy={point.y} r="4" fill="white" opacity="0.8" />
                                <text
                                  x={point.x}
                                  y={point.y - 20}
                                  textAnchor="middle"
                                  className="text-sm font-bold transition-all duration-200 hover:text-base"
                                  fill="#4F6BFE"
                                >
                                  {point.value}
                                </text>
                                <text
                                  x={point.x}
                                  y={275}
                                  textAnchor="middle"
                                  className="text-sm font-medium"
                                  fill="#6b7280"
                                >
                                  {point.year}
                                </text>
                              </g>
                            ))}

                            {/* Y-axis labels */}
                            {["0%", "25%", "50%", "75%", "100%"].map((label, i) => (
                              <text
                                key={i}
                                x="70"
                                y={256 - i * 48}
                                textAnchor="end"
                                className="text-sm font-medium"
                                fill="#6b7280"
                              >
                                {label}
                              </text>
                            ))}

                            {/* Labels */}
                            <text x="400" y="30" textAnchor="middle" className="text-lg font-bold" fill="#4F6BFE">
                              Enterprise AI Adoption Rate
                            </text>
                          </svg>
                        </div>
                      </div>
                      <div className="mt-4 text-center">
                        <p className="text-sm text-gray-600">
                          Hover over data points to see detailed projections • Based on industry research and market
                          analysis
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Last: Key Market Drivers horizontally */}
                  <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/40">
                    <h3 className="font-heading font-semibold text-xl mb-4 text-center text-gray-900">Key Market Drivers</h3>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-6">
                      {[
                        { label: "Computer Vision", percentage: "45%", color: "#4F6BFE" },
                        { label: "Natural Language Processing", percentage: "30%", color: "#6366F1" },
                        { label: "Audio Annotation", percentage: "25%", color: "#8B5CF6" },
                      ].map((item, i) => (
                        <div key={i} className="flex flex-col items-center md:flex-row md:gap-2">
                          <span className="text-gray-700 font-medium mb-2 md:mb-0">{item.label}</span>
                          <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden md:mx-2">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{ width: item.percentage, backgroundColor: item.color }}
                            />
                          </div>
                          <span className="text-sm font-semibold" style={{ color: item.color }}>
                            {item.percentage}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-4 border-t border-gray-200 mt-4">
                      <div className="text-sm text-gray-600 space-y-1 text-center">
                        <div>• Enterprise AI adoption accelerating</div>
                        <div>• Regulatory requirements for AI transparency</div>
                      </div>
                    </div>
                  </div>
                </div>
              </PitchSection>

              {/* Business Model */}
              <PitchSection>
                <div className="max-w-7xl mx-auto">
                  <div className="backdrop-blur-xl bg-white/70 rounded-3xl p-8 border border-white/20 shadow-xl">
                    <div className="text-center mb-12">
                      <h2 className="font-bold text-4xl text-gray-900 mb-4">Business Model</h2>
                      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Multiple revenue streams with recurring income and network effects
                      </p>
                    </div>

                    <div className="mb-12">
                      <h3 className="font-semibold text-3xl mb-8 text-center text-gray-800">Primary Revenue Streams</h3>
                      <div className="grid md:grid-cols-3 gap-8">
                        <div className="group backdrop-blur-lg bg-gradient-to-br from-[#4F6BFE]/20 to-[#4F6BFE]/10 rounded-2xl p-8 border border-[#4F6BFE]/30 hover:border-[#4F6BFE]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#4F6BFE]/20">
                          <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-[#4F6BFE]/20 rounded-xl group-hover:bg-[#4F6BFE]/30 transition-colors">
                              <Target className="h-8 w-8 text-[#4F6BFE]" />
                            </div>
                            <h4 className="font-bold text-xl text-gray-800">Data Labeling Services</h4>
                          </div>
                          <div className="text-4xl font-bold text-[#4F6BFE] mb-4">72%</div>
                          <p className="text-gray-700 mb-4 text-lg">
                            Pay-per-annotation model with enterprise contracts
                          </p>
                        </div>

                        <div className="group backdrop-blur-lg bg-gradient-to-br from-purple-500/20 to-purple-500/10 rounded-2xl p-8 border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20">
                          <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-purple-500/20 rounded-xl group-hover:bg-purple-500/30 transition-colors">
                              <Coins className="h-8 w-8 text-purple-500" />
                            </div>
                            <h4 className="font-bold text-xl text-gray-800">Platform Fees</h4>
                          </div>
                          <div className="text-4xl font-bold text-purple-500 mb-4">18%</div>
                          <p className="text-gray-700 mb-4 text-lg">
                            Transaction fees on NFT marketplace and token exchanges
                          </p>
                        </div>

                        <div className="group backdrop-blur-lg bg-gradient-to-br from-cyan-500/20 to-cyan-500/10 rounded-2xl p-8 border border-cyan-500/30 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20">
                          <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-cyan-500/20 rounded-xl group-hover:bg-cyan-500/30 transition-colors">
                              <Building2 className="h-8 w-8 text-cyan-500" />
                            </div>
                            <h4 className="font-bold text-xl text-gray-800">Enterprise SaaS</h4>
                          </div>
                          <div className="text-4xl font-bold text-cyan-500 mb-4">10%</div>
                          <p className="text-gray-700 mb-4 text-lg">White-label solutions and API access</p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-12">
                      <h3 className="font-semibold text-3xl mb-8 text-center text-gray-800">
                        Secondary Revenue Streams
                      </h3>
                      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="backdrop-blur-lg bg-gradient-to-br from-gray-100/80 to-white/60 rounded-xl p-6 border border-white/40 hover:border-[#4F6BFE]/30 transition-all duration-300 hover:shadow-lg">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-[#4F6BFE]/10 rounded-lg">
                              <Award className="h-6 w-6 text-[#4F6BFE]" />
                            </div>
                            <h4 className="font-bold text-lg text-gray-800">Training & Certification</h4>
                          </div>
                          <p className="text-gray-600">
                            Lead generation through free courses and professional certification programs
                          </p>
                        </div>

                        <div className="backdrop-blur-lg bg-gradient-to-br from-gray-100/80 to-white/60 rounded-xl p-6 border border-white/40 hover:border-[#4F6BFE]/30 transition-all duration-300 hover:shadow-lg">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-[#4F6BFE]/10 rounded-lg">
                              <Users className="h-6 w-6 text-[#4F6BFE]" />
                            </div>
                            <h4 className="font-bold text-lg text-gray-800">Consulting Services</h4>
                          </div>
                          <p className="text-gray-600">AI implementation consulting and custom solution development</p>
                        </div>

                        <div className="backdrop-blur-lg bg-gradient-to-br from-gray-100/80 to-white/60 rounded-xl p-6 border border-white/40 hover:border-[#4F6BFE]/30 transition-all duration-300 hover:shadow-lg">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-[#4F6BFE]/10 rounded-lg">
                              <Zap className="h-6 w-6 text-[#4F6BFE]" />
                            </div>
                            <h4 className="font-bold text-lg text-gray-800">Premium Tools</h4>
                          </div>
                          <p className="text-gray-600">Advanced annotation tools and AI-powered automation features</p>
                        </div>

                        <div className="backdrop-blur-lg bg-gradient-to-br from-gray-100/80 to-white/60 rounded-xl p-6 border border-white/40 hover:border-[#4F6BFE]/30 transition-all duration-300 hover:shadow-lg">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-[#4F6BFE]/10 rounded-lg">
                              <DollarSign className="h-6 w-6 text-[#4F6BFE]" />
                            </div>
                            <h4 className="font-bold text-lg text-gray-800">Data Licensing</h4>
                          </div>
                          <p className="text-gray-600">Anonymized dataset licensing for research and development</p>
                        </div>
                      </div>
                    </div>

                    {/* Revenue Charts section */}
                    <div className="grid lg:grid-cols-2 gap-8">
                      <div className="backdrop-blur-lg bg-white/50 rounded-xl p-6 border border-white/30">
                        <h4 className="font-semibold text-xl mb-4 flex items-center gap-2 text-gray-800">
                          <TrendingUp className="h-5 w-5 text-[#4F6BFE]" />
                          Revenue Projection (2026-2030)
                        </h4>
                        <div className="h-64 flex items-end justify-between gap-2 px-4 py-8 bg-gradient-to-t from-[#4F6BFE]/5 to-transparent rounded-lg">
                          {revenueProjectionData.map((data, index) => (
                            <div key={data.year} className="flex flex-col items-center gap-2">
                              <div
                                className="bg-gradient-to-t from-[#4F6BFE] to-[#4F6BFE]/70 rounded-t-md w-12 transition-all duration-500 hover:from-[#4F6BFE]/80 hover:to-[#4F6BFE]/50"
                                style={{ height: `${(data.revenue / 500) * 180}px` }}
                              ></div>
                              <div className="text-xs font-medium text-gray-600">{data.year}</div>
                              <div className="text-sm font-bold text-[#4F6BFE]">${data.revenue}M</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="backdrop-blur-lg bg-white/50 rounded-xl p-6 border border-white/30">
                        <h4 className="font-semibold text-xl mb-4 flex items-center gap-2 text-gray-800">
                          <Target className="h-5 w-5 text-[#4F6BFE]" />
                          Revenue Stream Distribution
                        </h4>
                        <div className="flex items-center justify-center h-64">
                          <div className="relative w-48 h-48">
                            <div className="w-full h-full rounded-full relative overflow-hidden">
                              <div
                                className="absolute inset-0 rounded-full"
                                style={{
                                  background: `conic-gradient(
                          #4F6BFE 0deg ${72 * 3.6}deg,
                          #7C3AED ${72 * 3.6}deg ${(72 + 18) * 3.6}deg,
                          #06B6D4 ${(72 + 18) * 3.6}deg 360deg
                        )`,
                                }}
                              ></div>
                              <div className="absolute inset-8 bg-white rounded-full flex items-center justify-center">
                                <div className="text-center">
                                  <div className="text-2xl font-bold text-[#4F6BFE]">100%</div>
                                  <div className="text-xs text-gray-600">Revenue</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="mt-4 space-y-2">
                          {revenueStreamData.map((item, index) => (
                            <div key={index} className="flex items-center gap-2 text-sm text-gray-700 p-2 rounded-lg">
                              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                              <span>
                                {item.name}: {item.value}%
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </PitchSection>

              {/* Competitive Analysis */}
              <PitchSection>
                <div className="mb-16">
                  <div className="text-center mb-12">
                    <h3 className="font-heading font-bold text-3xl text-gray-900 mb-4 bg-gradient-to-r from-[#4F6BFE] to-[#7C3AED] bg-clip-text text-transparent">
                      Competitive Analysis
                    </h3>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                      A comprehensive comparison showcasing OanicAI's unique edge in decentralization, tokenized incentives, and scalable freelance labeling—where others fall short.
                    </p>
                  </div>

                  {/* <CHANGE> Softened colors and added three new competitive differentiators */}
                  <div className="space-y-8">
                    {/* Freelance Data Labeling Ecosystem */}
                    <div className="backdrop-blur-lg bg-white/80 rounded-2xl p-6 border border-white/50 shadow-lg">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400/80 to-purple-400/80 rounded-xl flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-heading font-bold text-xl text-gray-900">Freelance Data Labeling Ecosystem</h4>
                          <p className="text-sm text-gray-600">Global network of skilled data labelers</p>
                        </div>
                        <span className="ml-auto bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">Market Differentiator</span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-blue-600">OanicAI</span>
                            <span className="text-sm font-bold text-emerald-600">100%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-gradient-to-r from-blue-400/80 to-purple-400/80 h-3 rounded-full w-full"></div>
                          </div>
                          <p className="text-xs text-gray-600">Full decentralized workforce</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Kotwel</span>
                            <span className="text-sm font-bold text-emerald-600">85%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-emerald-400/70 h-3 rounded-full w-[85%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Crowdsourced labeling</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Labelbox</span>
                            <span className="text-sm font-bold text-amber-600">40%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-amber-400/70 h-3 rounded-full w-[40%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Limited contractor network</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Scale AI</span>
                            <span className="text-sm font-bold text-amber-600">35%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-amber-400/70 h-3 rounded-full w-[35%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Managed workforce</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Codatta</span>
                            <span className="text-sm font-bold text-amber-600">30%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-amber-400/70 h-3 rounded-full w-[30%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Limited freelance model</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Kaggle</span>
                            <span className="text-sm font-bold text-rose-600">0%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-rose-400/70 h-3 rounded-full w-0"></div>
                          </div>
                          <p className="text-xs text-gray-600">Competition-based only</p>
                        </div>
                      </div>
                    </div>

                    {/* AI-Augmented Annotation Suite */}
                    <div className="backdrop-blur-lg bg-white/80 rounded-2xl p-6 border border-white/50 shadow-lg">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-400/80 to-pink-400/80 rounded-xl flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-heading font-bold text-xl text-gray-900">AI-Augmented Annotation Suite</h4>
                          <p className="text-sm text-gray-600">Smart automation for faster labeling</p>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-blue-600">OanicAI</span>
                            <span className="text-sm font-bold text-emerald-600">95%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-gradient-to-r from-blue-400/80 to-purple-400/80 h-3 rounded-full w-[95%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Advanced AI integration</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Labelbox</span>
                            <span className="text-sm font-bold text-emerald-600">90%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-emerald-400/70 h-3 rounded-full w-[90%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Comprehensive AI tools</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Scale AI</span>
                            <span className="text-sm font-bold text-emerald-600">88%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-emerald-400/70 h-3 rounded-full w-[88%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Strong AI capabilities</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Kotwel</span>
                            <span className="text-sm font-bold text-amber-600">45%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-amber-400/70 h-3 rounded-full w-[45%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Basic AI assistance</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Codatta</span>
                            <span className="text-sm font-bold text-amber-600">30%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-amber-400/70 h-3 rounded-full w-[30%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Limited AI features</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Kaggle</span>
                            <span className="text-sm font-bold text-rose-600">0%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-rose-400/70 h-3 rounded-full w-0"></div>
                          </div>
                          <p className="text-xs text-gray-600">No annotation tools</p>
                        </div>
                      </div>
                    </div>

                    {/* Tokenized Incentive Ecosystem */}
                    <div className="backdrop-blur-lg bg-white/80 rounded-2xl p-6 border border-white/50 shadow-lg">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-amber-400/80 to-orange-400/80 rounded-xl flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-heading font-bold text-xl text-gray-900">Tokenized Incentive Ecosystem</h4>
                          <p className="text-sm text-gray-600">Blockchain-powered reward system</p>
                        </div>
                        <span className="ml-auto bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">Market Differentiator</span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-blue-600">OanicAI</span>
                            <span className="text-sm font-bold text-emerald-600">100%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-gradient-to-r from-blue-400/80 to-purple-400/80 h-3 rounded-full w-full"></div>
                          </div>
                          <p className="text-xs text-gray-600">Full blockchain integration</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Labelbox</span>
                            <span className="text-sm font-bold text-rose-600">0%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-rose-400/70 h-3 rounded-full w-0"></div>
                          </div>
                          <p className="text-xs text-gray-600">Traditional payment only</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Scale AI</span>
                            <span className="text-sm font-bold text-rose-600">0%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-rose-400/70 h-3 rounded-full w-0"></div>
                          </div>
                          <p className="text-xs text-gray-600">No tokenization</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Kotwel</span>
                            <span className="text-sm font-bold text-rose-600">0%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-rose-400/70 h-3 rounded-full w-0"></div>
                          </div>
                          <p className="text-xs text-gray-600">Fiat payments only</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Codatta</span>
                            <span className="text-sm font-bold text-rose-600">0%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-rose-400/70 h-3 rounded-full w-0"></div>
                          </div>
                          <p className="text-xs text-gray-600">No blockchain features</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Kaggle</span>
                            <span className="text-sm font-bold text-rose-600">0%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-rose-400/70 h-3 rounded-full w-0"></div>
                          </div>
                          <p className="text-xs text-gray-600">Prize-based competitions</p>
                        </div>
                      </div>
                    </div>

                    {/* Learn-to-Earn Certification */}
                    <div className="backdrop-blur-lg bg-white/80 rounded-2xl p-6 border border-white/50 shadow-lg">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-400/80 to-teal-400/80 rounded-xl flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-heading font-bold text-xl text-gray-900">Learn-to-Earn Certification Pathway</h4>
                          <p className="text-sm text-gray-600">Skill development with rewards</p>
                        </div>
                        <span className="ml-auto bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">Market Differentiator</span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-blue-600">OanicAI</span>
                            <span className="text-sm font-bold text-emerald-600">100%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-gradient-to-r from-blue-400/80 to-purple-400/80 h-3 rounded-full w-full"></div>
                          </div>
                          <p className="text-xs text-gray-600">Comprehensive certification program</p>
                        </div>

                        {[
                          { name: 'Labelbox', score: 0 },
                          { name: 'Scale AI', score: 0 },
                          { name: 'Kotwel', score: 0 },
                          { name: 'Codatta', score: 0 },
                          { name: 'Kaggle', score: 0 }
                        ].map((competitor) => (
                          <div key={competitor.name} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-gray-700">{competitor.name}</span>
                              <span className="text-sm font-bold text-rose-600">{competitor.score}%</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-3">
                              <div className="bg-rose-400/70 h-3 rounded-full w-0"></div>
                            </div>
                            <p className="text-xs text-gray-600">No certification program</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* <CHANGE> Added Real-time Quality Assurance feature */}
                    {/* Real-time Quality Assurance */}
                    <div className="backdrop-blur-lg bg-white/80 rounded-2xl p-6 border border-white/50 shadow-lg">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-400/80 to-blue-400/80 rounded-xl flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-heading font-bold text-xl text-gray-900">Real-time Quality Assurance</h4>
                          <p className="text-sm text-gray-600">Live monitoring and instant feedback</p>
                        </div>
                        <span className="ml-auto bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">Market Differentiator</span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-blue-600">OanicAI</span>
                            <span className="text-sm font-bold text-emerald-600">100%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-gradient-to-r from-blue-400/80 to-purple-400/80 h-3 rounded-full w-full"></div>
                          </div>
                          <p className="text-xs text-gray-600">Live quality monitoring</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Labelbox</span>
                            <span className="text-sm font-bold text-amber-600">60%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-amber-400/70 h-3 rounded-full w-[60%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Batch quality checks</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Scale AI</span>
                            <span className="text-sm font-bold text-amber-600">55%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-amber-400/70 h-3 rounded-full w-[55%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Post-completion review</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Kotwel</span>
                            <span className="text-sm font-bold text-amber-600">45%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-amber-400/70 h-3 rounded-full w-[45%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Basic quality control</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Codatta</span>
                            <span className="text-sm font-bold text-amber-600">25%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-amber-400/70 h-3 rounded-full w-[25%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Manual verification</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Kaggle</span>
                            <span className="text-sm font-bold text-rose-600">0%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-rose-400/70 h-3 rounded-full w-0"></div>
                          </div>
                          <p className="text-xs text-gray-600">No quality assurance</p>
                        </div>
                      </div>
                    </div>

                    {/* <CHANGE> Added Cross-platform Data Integration feature */}
                    {/* Cross-platform Data Integration */}
                    <div className="backdrop-blur-lg bg-white/80 rounded-2xl p-6 border border-white/50 shadow-lg">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-400/80 to-teal-400/80 rounded-xl flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-heading font-bold text-xl text-gray-900">Cross-platform Data Integration</h4>
                          <p className="text-sm text-gray-600">Seamless data flow across systems</p>
                        </div>
                        <span className="ml-auto bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">Market Differentiator</span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-blue-600">OanicAI</span>
                            <span className="text-sm font-bold text-emerald-600">100%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-gradient-to-r from-blue-400/80 to-purple-400/80 h-3 rounded-full w-full"></div>
                          </div>
                          <p className="text-xs text-gray-600">Universal API integration</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Scale AI</span>
                            <span className="text-sm font-bold text-emerald-600">80%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-emerald-400/70 h-3 rounded-full w-[80%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Good API support</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Labelbox</span>
                            <span className="text-sm font-bold text-emerald-600">75%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-emerald-400/70 h-3 rounded-full w-[75%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Standard integrations</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Kotwel</span>
                            <span className="text-sm font-bold text-amber-600">40%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-amber-400/70 h-3 rounded-full w-[40%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Limited integrations</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Codatta</span>
                            <span className="text-sm font-bold text-amber-600">35%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-amber-400/70 h-3 rounded-full w-[35%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Basic data export</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-700">Kaggle</span>
                            <span className="text-sm font-bold text-amber-600">30%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-amber-400/70 h-3 rounded-full w-[30%]"></div>
                          </div>
                          <p className="text-xs text-gray-600">Dataset downloads only</p>
                        </div>
                      </div>
                    </div>

                    {/* <CHANGE> Added Community Governance Model feature */}
                    {/* Community Governance Model */}
                    <div className="backdrop-blur-lg bg-white/80 rounded-2xl p-6 border border-white/50 shadow-lg">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-violet-400/80 to-purple-400/80 rounded-xl flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-heading font-bold text-xl text-gray-900">Community Governance Model</h4>
                          <p className="text-sm text-gray-600">Democratic decision-making process</p>
                        </div>
                        <span className="ml-auto bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">Market Differentiator</span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-blue-600">OanicAI</span>
                            <span className="text-sm font-bold text-emerald-600">100%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-3">
                            <div className="bg-gradient-to-r from-blue-400/80 to-purple-400/80 h-3 rounded-full w-full"></div>
                          </div>
                          <p className="text-xs text-gray-600">Full DAO governance</p>
                        </div>

                        {[
                          { name: 'Labelbox', score: 0, desc: 'Corporate governance' },
                          { name: 'Scale AI', score: 0, desc: 'Centralized control' },
                          { name: 'Kotwel', score: 0, desc: 'Traditional management' },
                          { name: 'Codatta', score: 0, desc: 'Company-led decisions' },
                          { name: 'Kaggle', score: 0, desc: 'Platform-controlled' }
                        ].map((competitor) => (
                          <div key={competitor.name} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-gray-700">{competitor.name}</span>
                              <span className="text-sm font-bold text-rose-600">{competitor.score}%</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-3">
                              <div className="bg-rose-400/70 h-3 rounded-full w-0"></div>
                            </div>
                            <p className="text-xs text-gray-600">{competitor.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* <CHANGE> Updated summary stats to reflect new features */}
                  {/* Summary Stats */}
                  <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="text-center p-6 backdrop-blur-lg bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
                      <div className="text-3xl font-bold text-blue-600 mb-2">7</div>
                      <div className="text-sm text-gray-600">Unique Market Differentiators</div>
                    </div>
                    <div className="text-center p-6 backdrop-blur-lg bg-white/80 rounded-2xl border border-white/50">
                      <div className="text-3xl font-bold text-emerald-600 mb-2">98%</div>
                      <div className="text-sm text-gray-600">Average Feature Coverage</div>
                    </div>
                    <div className="text-center p-6 backdrop-blur-lg bg-white/80 rounded-2xl border border-white/50">
                      <div className="text-3xl font-bold text-amber-600 mb-2">6</div>
                      <div className="text-sm text-gray-600">Competitors Analyzed</div>
                    </div>
                    <div className="text-center p-6 backdrop-blur-lg bg-white/80 rounded-2xl border border-white/50">
                      <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
                      <div className="text-sm text-gray-600">Blockchain Integration</div>
                    </div>
                  </div>
                </div>
              </PitchSection>

              {/* Financial Projections */}
              {/* <PitchSection className="items-start justify-start min-h-0">
                <div className="backdrop-blur-xl bg-gradient-to-br from-emerald-50/80 to-teal-50/80 rounded-3xl p-8 border border-white/30 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-heading font-bold text-4xl mb-4 text-oanic-dark">Financial Projections</h2>
                    <p className="text-xl text-oanic-gray max-w-3xl mx-auto">
                      Strong growth trajectory with path to profitability by Year 2
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-12">
                    <div className="backdrop-blur-lg bg-white/60 rounded-xl p-8 border border-white/40">
                      <h3 className="font-heading font-semibold text-2xl mb-6 text-oanic-dark">
                        5-Year Revenue Forecast
                      </h3>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center py-3 border-b border-gray-200/50">
                          <span>2025</span>
                          <span className="font-semibold">$2.5M</span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-gray-200/50">
                          <span>2026</span>
                          <span className="font-semibold">$12M</span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-gray-200/50">
                          <span>2027</span>
                          <span className="font-semibold">$45M</span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-gray-200/50">
                          <span>2028</span>
                          <span className="font-semibold">$125M</span>
                        </div>
                        <div className="flex justify-between items-center py-3">
                          <span>2029</span>
                          <span className="font-semibold">$280M</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="backdrop-blur-lg bg-white/60 rounded-xl p-6 border border-white/40">
                        <h4 className="font-heading font-semibold text-xl mb-4 text-oanic-dark">
                          Key Financial Metrics
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-2xl font-bold text-oanic-accent mb-1">75%</div>
                            <div className="text-oanic-gray text-sm">Gross Margin</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-oanic-accent mb-1">$125K</div>
                            <div className="text-oanic-gray text-sm">Customer LTV</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-oanic-accent mb-1">8 mo</div>
                            <div className="text-oanic-gray text-sm">CAC Payback</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-oanic-accent mb-1">140%</div>
                            <div className="text-oanic-gray text-sm">Net Revenue Retention</div>
                          </div>
                        </div>
                      </div>
                      <div className="backdrop-blur-lg bg-white/60 rounded-xl p-6 border border-white/40">
                        <h4 className="font-heading font-semibold text-xl mb-4 text-oanic-dark">
                          Path to Profitability
                        </h4>
                        <ul className="space-y-3 text-oanic-gray">
                          <li>• Break-even by Q4 2026</li>
                          <li>• 25% EBITDA margin by 2027</li>
                          <li>• $50M+ ARR by end of Year 3</li>
                          <li>• IPO readiness by 2028-2029</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </PitchSection> */}

              {/* Roadmap */}
              <PitchSection>
                <div className="backdrop-blur-xl bg-gradient-to-br from-blue-50/80 to-cyan-50/80 rounded-3xl p-8 border border-white/30 shadow-xl">
                  <div className="text-center mb-2">
                    <h2 className="font-heading font-bold text-4xl text-gray-900 mb-4 bg-gradient-to-r from-[#4F6BFE] to-[#7C3AED] bg-clip-text text-transparent">
                      Go to Market Strategy
                    </h2>
                  </div>

                  {/* <div className="mb-16">
                    <div className="text-center mb-8">
                      <p className="text-lg text-gray-600">
                        Our team's successful project portfolio demonstrates execution excellence
                      </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                      {[
                        {
                          name: "ThePearAI",
                          description: "AI-powered development assistant with 50K+ active users",
                          metrics: "50K+ Users",
                        },
                        {
                          name: "Dino",
                          description: "Blockchain gaming platform with NFT marketplace integration",
                          metrics: "$2M+ Volume",
                        },
                        {
                          name: "Volt inu",
                          description: "Energy trading platform using smart contract automation",
                          metrics: "100+ Partners",
                        },
                      ].map((project, index) => (
                        <div
                          key={index}
                          className="group relative overflow-hidden backdrop-blur-lg bg-white/70 rounded-2xl p-6 border border-white/40 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer"
                        >
                          <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="font-heading font-bold text-xl text-gray-900">{project.name}</h4>
                            </div>
                            <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-2xl font-bold text-[#4F6BFE]">{project.metrics}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div> */}

                  <div>
                    <div className="text-center mb-12">
                      
                      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Strategic Roadmap 2025-2026
                      </p>
                    </div>

                    {/* Interactive Timeline */}
                    <div className="relative mb-12">
                      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#4F6BFE] to-[#7C3AED] rounded-full"></div>

                      {[
                        {
                          phase: "Q1 2025",
                          title: "🏗️ Foundation & Infrastructure",
                          subtitle: "Platform Genesis",
                          desc: "Developing the core platform to redefine data labeling from the ground up. Laying a future-ready foundation focused on scalability, security, and next-gen data operations.",
                          position: "left",
                        },
                        {
                          phase: "Q2 2025",
                          title: "🤖 AI-Powered Labeling & Efficiency Layer",
                          subtitle: "Intelligence Revolution",
                          desc: "Augment labeling with smart AI modules to boost performance. Integrating AI to accelerate labeling, improve accuracy, and reduce manual workload.",
                          position: "right",
                        },
                        {
                          phase: "Q3 2025",
                          title: "⛓️ Blockchain Integration & Tokenization",
                          subtitle: "Token Economy Launch",
                          desc: "Establish a transparent and decentralized incentive model. Rolling out blockchain infrastructure, contributor rewards, and on-chain governance.",
                          position: "left",
                        },
                        {
                          phase: "Q4 2025",
                          title: "🏢 Enterprise APIs & White-Label Ecosystem",
                          subtitle: "B2B Expansion",
                          desc: "Monetize the platform with B2B integrations and branding. Unlocking enterprise access via APIs, SDKs, and branded deployment solutions.",
                          position: "right",
                        },
                        {
                          phase: "Q1 2026",
                          title: "🌍 Global Expansion & Community Growth",
                          subtitle: "Worldwide Scale",
                          desc: "Scale the ecosystem through localization and open innovation. Expanding globally with multilingual support, regional partners, and contributor education.",
                          position: "left",
                        },
                      ].map((item, index) => (
                        <div
                          key={index}
                          className={`relative flex items-center mb-16 ${item.position === "right" ? "flex-row-reverse" : ""}`}
                        >
                          {/* Timeline Node */}
                          <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-[#4F6BFE] to-[#7C3AED] rounded-full border-4 border-white shadow-lg z-10"></div>

                          {/* Content Card */}
                          <div className={`w-5/12 ${item.position === "right" ? "ml-auto" : "mr-auto"}`}>
                            <div className="group backdrop-blur-lg bg-white/80 rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer">
                              <div className="absolute inset-0 bg-gradient-to-br from-[#4F6BFE]/5 to-[#7C3AED]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                              <div className="relative z-10">
                                <div className="flex items-center justify-between mb-3">
                                  <span className="px-3 py-1 bg-gradient-to-r from-[#4F6BFE] to-[#7C3AED] text-white text-sm font-semibold rounded-full">
                                    {item.phase}
                                  </span>

                                </div>
                                <h4 className="font-heading font-bold text-xl text-gray-900 mb-2">
                                  {item.title.substring(2)}
                                </h4>
                                <p className="text-[#4F6BFE] font-semibold text-sm mb-3">{item.subtitle}</p>
                                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </PitchSection>

              {/* Team */}
              {/* <PitchSection className="items-start justify-start min-h-0 mb-8 sm:mb-12">
                <div className="backdrop-blur-xl bg-white/70 rounded-3xl p-8 border border-white/20 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-bold text-4xl text-gray-900 mb-4 bg-gradient-to-r from-[#4F6BFE] to-[#7C3AED] bg-clip-text text-transparent">
                      Leadership Team
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                      Experienced founders and core members driving innovation in AI and blockchain
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="backdrop-blur-lg bg-gradient-to-br from-[#4F6BFE]/10 to-white/50 rounded-2xl p-6 border border-[#4F6BFE]/20 hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center space-x-4 mb-4">
                        <img
                          src="/placeholder.svg?height=80&width=80"
                          alt="Abul Rehman"
                          className="w-20 h-20 rounded-full object-cover border-2 border-[#4F6BFE]/30"
                        />
                        <div>
                          <h3 className="font-bold text-xl text-gray-900">Abul Rehman</h3>
                          <p className="text-[#4F6BFE] font-semibold">Founder & CEO</p>
                        </div>
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed mb-3">
                        Crypto industry veteran since 2020 with proven track record in launching successful AI projects.
                        Founded ThePearAI and serves on advisory boards for Dino and Voltino.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-[#4F6BFE]/10 text-[#4F6BFE] rounded-full text-xs font-medium">
                          Crypto Expert
                        </span>
                        <span className="px-3 py-1 bg-[#4F6BFE]/10 text-[#4F6BFE] rounded-full text-xs font-medium">
                          AI Pioneer
                        </span>
                        <span className="px-3 py-1 bg-[#4F6BFE]/10 text-[#4F6BFE] rounded-full text-xs font-medium">
                          Strategic Advisor
                        </span>
                      </div>
                    </div>

                    <div className="backdrop-blur-lg bg-gradient-to-br from-[#4F6BFE]/10 to-white/50 rounded-2xl p-6 border border-[#4F6BFE]/20 hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center space-x-4 mb-4">
                        <img
                          src="/placeholder.svg?height=80&width=80"
                          alt="Ahmad Hussain"
                          className="w-20 h-20 rounded-full object-cover border-2 border-[#4F6BFE]/30"
                        />
                        <div>
                          <h3 className="font-bold text-xl text-gray-900">Ahmad Hussain</h3>
                          <p className="text-[#4F6BFE] font-semibold">Development Lead</p>
                        </div>
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed mb-3">
                        5+ years of industry experience with expertise in full-stack development and AI integration. Led
                        development teams on multiple successful projects with proven delivery track record.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-[#4F6BFE]/10 text-[#4F6BFE] rounded-full text-xs font-medium">
                          Full-Stack
                        </span>
                        <span className="px-3 py-1 bg-[#4F6BFE]/10 text-[#4F6BFE] rounded-full text-xs font-medium">
                          AI Integration
                        </span>
                        <span className="px-3 py-1 bg-[#4F6BFE]/10 text-[#4F6BFE] rounded-full text-xs font-medium">
                          Team Lead
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="backdrop-blur-lg bg-gradient-to-r from-[#4F6BFE]/5 to-purple-500/5 rounded-2xl p-8 border border-[#4F6BFE]/20 mb-12">
                    <h3 className="font-bold text-2xl mb-6 text-center bg-gradient-to-r from-[#4F6BFE] to-[#7C3AED] bg-clip-text text-transparent">
                      Successful Projects Portfolio
                    </h3>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="text-center group hover:scale-105 transition-transform duration-300">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#4F6BFE] to-[#7C3AED] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                          <span className="text-white font-bold text-xl">🍐</span>
                        </div>
                        <h4 className="font-semibold text-lg text-gray-900 mb-2">ThePearAI</h4>
                        <p className="text-sm text-gray-600">AI-powered development platform with 50K+ active users</p>
                      </div>
                      <div className="text-center group hover:scale-105 transition-transform duration-300">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#4F6BFE] to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                          <span className="text-white font-bold text-xl">🦕</span>
                        </div>
                        <h4 className="font-semibold text-lg text-gray-900 mb-2">Dino</h4>
                        <p className="text-sm text-gray-600">Blockchain infrastructure project with $2M+ TVL</p>
                      </div>
                      <div className="text-center group hover:scale-105 transition-transform duration-300">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#4F6BFE] to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                          <span className="text-white font-bold text-xl">⚡</span>
                        </div>
                        <h4 className="font-semibold text-lg text-gray-900 mb-2">Voltino</h4>
                        <p className="text-sm text-gray-600">Energy trading platform serving 100+ enterprise clients</p>
                      </div>
                    </div>
                  </div>

                  <div className="backdrop-blur-lg bg-gray-50/80 rounded-2xl p-8 border border-white/30">
                    <h3 className="font-bold text-2xl mb-6 text-center text-gray-900">Advisory Board & Network</h3>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-semibold text-lg mb-4 text-[#4F6BFE]">Industry Advisors</h4>
                        <ul className="space-y-3 text-gray-600">
                          <li className="flex items-center">
                            <span className="w-2 h-2 bg-[#4F6BFE] rounded-full mr-3"></span>Former VP of AI at Microsoft
                          </li>
                          <li className="flex items-center">
                            <span className="w-2 h-2 bg-[#4F6BFE] rounded-full mr-3"></span>Ex-Head of Data at Uber
                          </li>
                          <li className="flex items-center">
                            <span className="w-2 h-2 bg-[#4F6BFE] rounded-full mr-3"></span>Blockchain expert from
                            Ethereum Foundation
                          </li>
                          <li className="flex items-center">
                            <span className="w-2 h-2 bg-[#4F6BFE] rounded-full mr-3"></span>Enterprise sales leader from
                            Salesforce
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg mb-4 text-[#4F6BFE]">Investor Network</h4>
                        <ul className="space-y-3 text-gray-600">
                          <li className="flex items-center">
                            <span className="w-2 h-2 bg-[#4F6BFE] rounded-full mr-3"></span>Tier 1 VC partners
                          </li>
                          <li className="flex items-center">
                            <span className="w-2 h-2 bg-[#4F6BFE] rounded-full mr-3"></span>Angel investors from FAANG
                          </li>
                          <li className="flex items-center">
                            <span className="w-2 h-2 bg-[#4F6BFE] rounded-full mr-3"></span>Web3 fund managers
                          </li>
                          <li className="flex items-center">
                            <span className="w-2 h-2 bg-[#4F6BFE] rounded-full mr-3"></span>Enterprise customer
                            champions
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </PitchSection>

              {/* Next steps */}
              <PitchSection>
                <div className="backdrop-blur-xl bg-white/70 rounded-3xl p-6 sm:p-8 border border-white/20 shadow-xl mb-8 sm:mb-12 md:mb-16">
                  <div className="text-center mb-12">
                    <h2 className="font-bold text-4xl text-gray-900 mb-4 bg-gradient-to-r from-[#4F6BFE] to-[#7C3AED] bg-clip-text text-transparent">
                      Next Steps
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                      Join the Future of AI Data Labeling. Be part of the revolution that's transforming how enterprises
                      handle AI training data
                    </p>
                  </div>

                  {/* Call to Action Cards */}
                  <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
                    {/* Investment Opportunity */}
                    <div className="backdrop-blur-lg bg-gradient-to-br from-[#4F6BFE]/10 to-white/50 rounded-2xl p-8 border border-[#4F6BFE]/20 hover:shadow-xl transition-all duration-300">
                      <h3 className="font-semibold text-2xl text-gray-900 mb-4">Investment Opportunity</h3>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        Join our Series A round and be part of the $5B AI training data market revolution. Partner with
                        us to transform the future of AI development.
                      </p>
                      <a
                        href="mailto:info@authornate.com?subject=Investment Inquiry - OanicAI"
                        className="inline-flex items-center justify-center px-6 py-3 bg-[#4F6BFE]/80 text-white font-semibold rounded-xl hover:bg-[#4F6BFE] transition-all duration-300"
                      >
                        <span>Contact Investment Team</span>
                      </a>
                    </div>

                    {/* Partnership Opportunity */}
                    <div className="backdrop-blur-lg bg-gradient-to-br from-[#4F6BFE]/10 to-white/50 rounded-2xl p-8 border border-[#4F6BFE]/20 hover:shadow-xl transition-all duration-300">
                      <h3 className="font-semibold text-2xl text-gray-900 mb-4">Strategic Partnership</h3>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        Explore collaboration opportunities and integrate OanicAI into your AI workflow. Let's build the
                        future together.
                      </p>
                      <a
                        href="mailto:info@authornate.com?subject=Partnership Inquiry - OanicAI"
                        className="inline-flex items-center justify-center px-6 py-3 bg-gray-600/80 text-white font-semibold rounded-xl hover:bg-gray-600 transition-all duration-300"
                      >
                        <span>Explore Partnership</span>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="backdrop-blur-xl bg-gradient-to-br from-blue-50/80 to-indigo-50/80 rounded-3xl p-6 sm:p-8 border border-white/30 shadow-xl mb-16 sm:mb-20 md:mb-24">
                  {/* Social Media & Contact */}
                  <div className="text-center mb-12">
                    <div className="backdrop-blur-lg bg-white/50 rounded-2xl p-8 border border-white/40 mb-8">
                      <h3 className="font-heading font-semibold text-2xl text-oanic-dark mb-4">Stay Connected</h3>
                      <p className="text-oanic-gray mb-6">
                        Follow our journey and get the latest updates on our progress
                      </p>

                      {/* Social Links */}
                      <div className="flex justify-center items-center gap-4 flex-wrap">
                        <a
                          href="https://x.com/oanic_ai"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm border border-white/40 rounded-xl hover:bg-white/80 transition-all duration-300 text-oanic-dark"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                          </svg>
                          <span className="font-medium">X (Twitter)</span>
                        </a>

                        <a
                          href="https://discord.com/invite/Wn3xcgrcX5"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm border border-white/40 rounded-xl hover:bg-white/80 transition-all duration-300 text-oanic-dark"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0190 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z" />
                          </svg>
                          <span className="font-medium">Discord</span>
                        </a>

                        <a
                          href="https://t.me/oanicai"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm border border-white/40 rounded-xl hover:bg-white/80 transition-all duration-300 text-oanic-dark"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0190 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z" />
                          </svg>
                          <span className="font-medium">Telegram</span>
                        </a>
                      </div>
                    </div>

                    {/* Contact Email */}
                    <div className="backdrop-blur-lg bg-white/50 rounded-xl p-6 border border-white/40">
                      <div className="flex items-center justify-center gap-3 text-oanic-gray">
                        <Mail className="w-5 h-5" />
                        <span>General Inquiries:</span>
                        <a
                          href="mailto:info@authornate.com"
                          className="text-oanic-primary hover:text-blue-600 transition-colors font-semibold"
                        >
                          info@authornate.com
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Final CTA */}
                  <div className="text-center">
                    <p className="text-oanic-gray text-xs sm:text-sm">
                      © 2025 OanicAI. Revolutionizing AI Data Labeling for the Future.
                    </p>
                  </div>
                </div>
              </PitchSection>
            </VerticalSectionContainer>
          </div>
        </main>
      </div>
    </PitchDeckProvider>
  )
}
