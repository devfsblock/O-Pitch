import { PitchDeckProvider } from "@/contexts/pitch-deck-context"
import { NavigationHeader } from "@/components/navigation-header"
import { SidebarNavigation } from "@/components/sidebar-navigation"
import { Footer } from "@/components/footer"
import { BottomNavigation } from "@/components/bottom-navigation"
import { VerticalSectionContainer } from "@/components/vertical-section-container"
import { PitchSection } from "@/components/pitch-section"
import { MarketGrowthChart } from "@/components/charts/market-growth-chart"
import { AdoptionCurveChart } from "@/components/charts/adoption-curve-chart"
import { CompetitiveAnalysisTable } from "@/components/charts/competitive-analysis-table"
import { RoadmapTimeline } from "@/components/charts/roadmap-timeline"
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
  Mail,
  Linkedin,
  X,
  AlertTriangle,
  CheckCircle,
  Target,
  DollarSign,
  Building2,
} from "lucide-react"

export default function Home() {
  return (
    <PitchDeckProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-200 to-gray-150" >
        <NavigationHeader />
        {/* SidebarNavigation is hidden on mobile, visible on tablet and desktop */}
        <div className="hidden md:block">
          <SidebarNavigation />
        </div>
        <Footer />
        <BottomNavigation />
        <main className="main-content-with-sidebar sidebar-close transition-all duration-300 ease-in-out flex items-center justify-center pt-12 sm:pt-24"> {/* Adjusted padding top for mobile screens */}
          <div className="max-w-5xl mx-auto px-4 pt-2">
            <VerticalSectionContainer>
              {/* Introduction */}
              <PitchSection>
                <div className="backdrop-blur-xl bg-white/70 rounded-3xl p-8 border border-white/20 shadow-xl">
                  <div className="text-center mb-8 sm:mb-12">
                    <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-oanic-dark mb-4">
                      Welcome to OanicAI
                    </h1>
                    <p className="text-lg sm:text-xl text-oanic-gray max-w-3xl mx-auto px-4">
                      AI-Powered Data Labeling Platform with Reward Based Labeling, Trusted Validation & NFT Datasets
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">


                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
                      <div className="w-12 h-12 bg-oanic-accent/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        <Coins className="h-6 w-6 text-oanic-accent" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-oanic-dark mb-3">Learn-to-Earn Academy</h3>
                      <p className="text-oanic-gray text-sm leading-relaxed">
                        Learn labeling, get certified, earn $OANIC.
                      </p>
                    </div>

                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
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
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
                      <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        <Zap className="h-6 w-6 text-green-500" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-oanic-dark mb-3">AI-Augmented Labeling</h3>
                      <p className="text-oanic-gray text-sm leading-relaxed">
                        AI speeds labeling, humans ensure precision.
                      </p>
                    </div>
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        <TrendingUp className="h-6 w-6 text-blue-500" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-oanic-dark mb-3">99.5% Accuracy</h3>
                      <p className="text-oanic-gray text-sm leading-relaxed">
                        Multi-step checks deliver 99.5% accuracy.

                      </p>
                    </div>



                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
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

                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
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
                    <div className="inline-flex items-center gap-2 backdrop-blur-sm bg-oanic-primary/10 text-oanic-primary px-6 py-3 rounded-full font-medium border border-oanic-primary/20">
                      <span>Navigate through the slides to learn more</span>
                      <TrendingUp className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </PitchSection>

              {/* Problem Statement */}
              <PitchSection className="items-start justify-start min-h-0">
               <div className="backdrop-blur-xl bg-gradient-to-br from-oanic-primary/10 to-blue-500/10 rounded-3xl p-8 border border-white/30 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-heading font-bold text-4xl text-oanic-dark mb-4">The Problem</h2>
                    <p className="text-xl text-oanic-gray max-w-3xl mx-auto">
                      The $1.45B AI data labeling market faces critical challenges that limit AI development speed and
                      quality
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-red-50/90 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0 border border-red-100/60">
                          <AlertTriangle className="h-6 w-6 text-red-600" />
                        </div>
                        <div>
                          <h3 className="font-heading font-semibold text-xl mb-3">Quality Inconsistency</h3>
                          <p className="text-oanic-gray">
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
                          <h3 className="font-heading font-semibold text-xl mb-3">High Costs & Slow Turnaround</h3>
                          <p className="text-oanic-gray">
                            Enterprise clients pay $0.10-$2.00 per annotation with 2-4 week delivery times, creating
                            bottlenecks in AI development cycles
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-red-50/90 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0 border border-red-100/60">
                          <Shield className="h-6 w-6 text-red-600" />
                        </div>
                        <div>
                          <h3 className="font-heading font-semibold text-xl mb-3">Data Ownership Issues</h3>
                          <p className="text-oanic-gray">
                            Centralized platforms control data with no transparency, limiting monetization opportunities
                            and creating vendor lock-in
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="backdrop-blur-lg bg-white/70 rounded-2xl p-8 border border-white/40 shadow-lg">
                      <h3 className="font-heading font-semibold text-2xl mb-6">Market Pain Points</h3>
                      <div className="space-y-4">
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
                </div>
              </PitchSection>

              {/* Solution */}
              <PitchSection>
                <div className="backdrop-blur-xl bg-gradient-to-br from-oanic-primary/10 to-blue-500/10 rounded-3xl p-8 border border-white/30 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-heading font-bold text-4xl mb-4 text-oanic-dark">Our Solution</h2>
                    <p className="text-xl text-oanic-gray max-w-3xl mx-auto">
                      Blockchain-powered data labeling with tokenized incentives, decentralized storage, and NFT
                      datasets
                    </p>
                  </div>
                  <div className="grid md:grid-cols-3 gap-8 mb-12">
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/40">
                      <CheckCircle className="h-12 w-12 mb-4 text-oanic-accent" />
                      <h3 className="font-heading font-semibold text-xl mb-4 text-oanic-dark">99.5% Accuracy</h3>
                      <p className="text-oanic-gray">
                        Multi-stage validation with consensus mechanisms and AI anomaly detection ensures
                        industry-leading precision
                      </p>
                    </div>
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/40">
                      <Zap className="h-12 w-12 mb-4 text-yellow-500" />
                      <h3 className="font-heading font-semibold text-xl mb-4 text-oanic-dark">5x Faster Delivery</h3>
                      <p className="text-oanic-gray">
                        Global workforce with AI-powered task matching delivers results in 2-5 days instead of weeks
                      </p>
                    </div>
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/40">
                      <DollarSign className="h-12 w-12 mb-4 text-oanic-accent" />
                      <h3 className="font-heading font-semibold text-xl mb-4 text-oanic-dark">70% Cost Reduction</h3>
                      <p className="text-oanic-gray">
                        Decentralized infrastructure and tokenized incentives reduce costs to $0.03-$0.60 per annotation
                      </p>
                    </div>
                  </div>
                  <div className="backdrop-blur-lg bg-white/50 rounded-2xl p-8 border border-white/40">
                    <h3 className="font-heading font-semibold text-2xl mb-6 text-center text-oanic-dark">
                      Key Differentiators
                    </h3>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-semibold text-lg mb-4 text-oanic-dark">Blockchain Infrastructure</h4>
                        <ul className="space-y-2 text-oanic-gray">
                          <li>• BNB Greenfield for decentralized storage</li>
                          <li>• Smart contracts for automated payments</li>
                          <li>• Immutable audit trails and provenance</li>
                          <li>• Cross-chain compatibility (ETH, BSC, Polygon)</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg mb-4 text-oanic-dark">Token Economy</h4>
                        <ul className="space-y-2 text-oanic-gray">
                          <li>• $OANIC rewards for quality labeling</li>
                          <li>• Staking rewards (8-15% APY)</li>
                          <li>• Performance multipliers (up to 3x)</li>
                          <li>• NFT dataset marketplace</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </PitchSection>

              {/* Market Opportunity - Removed dark background, added glass theme */}
              <PitchSection>
                <div className="backdrop-blur-xl bg-gradient-to-br from-blue-50/80 to-indigo-50/80 rounded-3xl p-8 border border-white/30 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-heading font-bold text-4xl mb-4 text-oanic-dark">Market Opportunity</h2>
                    <p className="text-xl text-oanic-gray max-w-3xl mx-auto">
                      The AI data labeling market is experiencing explosive growth, driven by increasing AI adoption
                      across industries
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
                    <div>
                      <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-8 border border-white/40">
                        <h3 className="font-heading font-semibold text-2xl mb-6 text-oanic-dark">Market Size Growth</h3>
                        <MarketGrowthChart />
                      </div>
                    </div>
                    <div className="space-y-8">
                      <div className="backdrop-blur-lg bg-white/50 rounded-xl p-6 border border-white/40">
                        <h4 className="font-heading font-semibold text-xl mb-4 text-oanic-dark">Market Statistics</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-3xl font-bold text-oanic-accent mb-1">$1.45B</div>
                            <div className="text-oanic-gray text-sm">2024 Market Size</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-oanic-accent mb-1">31.6%</div>
                            <div className="text-oanic-gray text-sm">Annual Growth Rate</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-oanic-accent mb-1">350M</div>
                            <div className="text-oanic-gray text-sm">Annotated Datasets</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-oanic-accent mb-1">69%</div>
                            <div className="text-oanic-gray text-sm">Outsourced Services</div>
                          </div>
                        </div>
                      </div>
                      <div className="backdrop-blur-lg bg-white/50 rounded-xl p-6 border border-white/40">
                        <h4 className="font-heading font-semibold text-xl mb-4 text-oanic-dark">Key Market Drivers</h4>
                        <ul className="space-y-3 text-oanic-gray">
                          <li>• Computer Vision (45% market share)</li>
                          <li>• Natural Language Processing (30%)</li>
                          <li>• Audio Annotation (25%)</li>
                          <li>• Enterprise AI adoption accelerating</li>
                          <li>• Regulatory requirements for AI transparency</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-12">
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-8 border border-white/40">
                      <h3 className="font-heading font-semibold text-2xl mb-6 text-center text-oanic-dark">
                        Market Segments
                      </h3>
                      <MarketSegmentsPieChart />
                    </div>
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-8 border border-white/40">
                      <h3 className="font-heading font-semibold text-2xl mb-6 text-center text-oanic-dark">
                        Geographic Distribution
                      </h3>
                      <GeographicDistributionChart />
                    </div>
                  </div>
                </div>
              </PitchSection>

              {/* Business Model */}
               <PitchSection>
                <div className="backdrop-blur-xl bg-white/70 rounded-3xl p-8 border border-white/20 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-heading font-bold text-4xl text-oanic-dark mb-4">Business Model</h2>
                    <p className="text-xl text-oanic-gray max-w-3xl mx-auto">
                      Multiple revenue streams with recurring income and network effects
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-12">
                    <div>
                      <h3 className="font-heading font-semibold text-2xl mb-6">Revenue Streams</h3>
                      <div className="space-y-6">
                        <div className="backdrop-blur-lg bg-gray-50/80 rounded-xl p-6 border border-white/30">
                          <div className="flex items-center gap-3 mb-3">
                            <Target className="h-6 w-6 text-oanic-primary" />
                            <h4 className="font-semibold text-lg">Data Labeling Services (72%)</h4>
                          </div>
                          <p className="text-oanic-gray mb-3">Pay-per-annotation model with enterprise contracts</p>
                          <div className="text-sm text-oanic-gray">
                            $0.03-$0.60 per annotation vs $0.10-$2.00 competitors
                          </div>
                        </div>
                        <div className="backdrop-blur-lg bg-gray-50/80 rounded-xl p-6 border border-white/30">
                          <div className="flex items-center gap-3 mb-3">
                            <Coins className="h-6 w-6 text-oanic-accent" />
                            <h4 className="font-semibold text-lg">Platform Fees (18%)</h4>
                          </div>
                          <p className="text-oanic-gray mb-3">
                            Transaction fees on NFT marketplace and token exchanges
                          </p>
                          <div className="text-sm text-oanic-gray">2.5% marketplace fee + 0.5% transaction fee</div>
                        </div>
                        <div className="backdrop-blur-lg bg-gray-50/80 rounded-xl p-6 border border-white/30">
                          <div className="flex items-center gap-3 mb-3">
                            <Building2 className="h-6 w-6 text-blue-500" />
                            <h4 className="font-semibold text-lg">Enterprise SaaS (10%)</h4>
                          </div>
                          <p className="text-oanic-gray mb-3">White-label solutions and API access</p>
                          <div className="text-sm text-oanic-gray">$5K-$50K monthly subscriptions</div>
                        </div>
                        <div className="backdrop-blur-lg bg-gray-50/80 rounded-xl p-6 border border-white/30">
                          <div className="flex items-center gap-3 mb-3">
                            <Award className="h-6 w-6 text-purple-500" />
                            <h4 className="font-semibold text-lg">Training & Certification (0%)</h4>
                          </div>
                          <p className="text-oanic-gray mb-3">Free courses and certifications (lead-gen & ecosystem growth)</p>
                          <div className="text-sm text-oanic-gray">Drives conversion to SaaS, labeling, and marketplace usage</div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-2xl mb-6">Financial Projections</h3>
                      <div className="backdrop-blur-lg bg-oanic-primary/10 rounded-xl p-6 mb-6 border border-oanic-primary/20">
                        <h4 className="font-semibold text-lg mb-4">3-Year Revenue Forecast</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span>2025 (Year 1)</span>
                            <span className="font-semibold">$2.5M</span>
                          </div>
                          <div className="flex justify-between">
                            <span>2026 (Year 2)</span>
                            <span className="font-semibold">$12M</span>
                          </div>
                          <div className="flex justify-between">
                            <span>2027 (Year 3)</span>
                            <span className="font-semibold">$45M</span>
                          </div>
                        </div>
                      </div>
                      <div className="backdrop-blur-lg bg-gray-50/80 rounded-xl p-6 border border-white/30">
                        <h4 className="font-semibold text-lg mb-4">Key Metrics</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span>Gross Margin</span>
                            <span className="font-semibold text-oanic-accent">75%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Customer LTV</span>
                            <span className="font-semibold">$125K</span>
                          </div>
                          <div className="flex justify-between">
                            <span>CAC Payback</span>
                            <span className="font-semibold">8 months</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Net Revenue Retention</span>
                            <span className="font-semibold">140%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </PitchSection> 

               {/* Traction & Metrics */}
              {/* <PitchSection>
                <div className="backdrop-blur-xl bg-gradient-to-br from-green-50/80 to-emerald-50/80 rounded-3xl p-8 border border-white/30 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-heading font-bold text-4xl text-oanic-dark mb-4">Traction & Metrics</h2>
                    <p className="text-xl text-oanic-gray max-w-3xl mx-auto">
                      Strong early indicators with growing user base and enterprise interest
                    </p>
                  </div>
                  <div className="grid md:grid-cols-4 gap-8 mb-12">
                    <div className="text-center p-6 backdrop-blur-lg bg-white/70 rounded-xl shadow-lg border border-white/40">
                      <div className="text-3xl font-bold text-oanic-primary mb-2">2,500+</div>
                      <div className="text-oanic-gray">Registered Users</div>
                    </div>
                    <div className="text-center p-6 backdrop-blur-lg bg-white/70 rounded-xl shadow-lg border border-white/40">
                      <div className="text-3xl font-bold text-oanic-accent mb-2">150K+</div>
                      <div className="text-oanic-gray">Annotations Completed</div>
                    </div>
                    <div className="text-center p-6 backdrop-blur-lg bg-white/70 rounded-xl shadow-lg border border-white/40">
                      <div className="text-3xl font-bold text-blue-500 mb-2">25</div>
                      <div className="text-oanic-gray">Enterprise Pilots</div>
                    </div>
                    <div className="text-center p-6 backdrop-blur-lg bg-white/70 rounded-xl shadow-lg border border-white/40">
                      <div className="text-3xl font-bold text-oanic-primary mb-2">$125K</div>
                      <div className="text-oanic-gray">MRR Growth</div>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-12">
                    <div className="backdrop-blur-lg bg-white/70 rounded-xl p-8 shadow-lg border border-white/40">
                      <h3 className="font-heading font-semibold text-2xl mb-6 text-oanic-dark">User Adoption</h3>
                      <AdoptionCurveChart />
                    </div>
                    <div className="space-y-6">
                      <div className="backdrop-blur-lg bg-white/70 rounded-xl p-6 shadow-lg border border-white/40">
                        <h4 className="font-semibold text-lg mb-4 text-oanic-dark">Key Achievements</h4>
                        <ul className="space-y-3 text-oanic-gray">
                          <li>• 99.2% accuracy rate in beta testing</li>
                          <li>• 3.5x faster than traditional platforms</li>
                          <li>• $50K+ in pilot project revenue</li>
                          <li>• 15+ enterprise LOIs signed</li>
                          <li>• Partnership with 3 major AI companies</li>
                        </ul>
                      </div>
                      <div className="backdrop-blur-lg bg-white/70 rounded-xl p-6 shadow-lg border border-white/40">
                        <h4 className="font-semibold text-lg mb-4 text-oanic-dark">Customer Testimonials</h4>
                        <blockquote className="text-oanic-gray italic">
                          "OanicAI delivered 40% cost savings with better quality than our previous vendor. The
                          blockchain verification gives us confidence in data integrity."
                        </blockquote>
                        <div className="text-sm text-oanic-gray mt-2">- Fortune 500 AI Company</div>
                      </div>
                    </div>
                  </div>
                </div>
              </PitchSection> */}

              {/* Technology Stack*/}
              {/* <PitchSection>
                <div className="backdrop-blur-xl bg-gradient-to-br from-purple-50/80 to-indigo-50/80 rounded-3xl p-8 border border-white/30 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-heading font-bold text-4xl mb-4 text-oanic-dark">Technology Stack</h2>
                    <p className="text-xl text-oanic-gray max-w-3xl mx-auto">
                      Built on cutting-edge blockchain infrastructure with enterprise-grade security and scalability
                    </p>
                  </div>
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="backdrop-blur-lg bg-white/60 rounded-xl p-6 border border-white/40">
                      <h3 className="font-heading font-semibold text-xl mb-4 text-oanic-dark">Blockchain Layer</h3>
                      <ul className="space-y-3 text-oanic-gray">
                        <li>• BNB Greenfield for decentralized storage</li>
                        <li>• Smart contracts for automated payments</li>
                        <li>• Cross-chain compatibility (ETH, BSC, Polygon)</li>
                        <li>• IPFS integration for data integrity</li>
                      </ul>
                    </div>
                    <div className="backdrop-blur-lg bg-white/60 rounded-xl p-6 border border-white/40">
                      <h3 className="font-heading font-semibold text-xl mb-4 text-oanic-dark">
                        AI & ML Infrastructure
                      </h3>
                      <ul className="space-y-3 text-oanic-gray">
                        <li>• TensorFlow & PyTorch integration</li>
                        <li>• Computer vision pipelines</li>
                        <li>• NLP processing engines</li>
                        <li>• Quality scoring algorithms</li>
                      </ul>
                    </div>
                    <div className="backdrop-blur-lg bg-white/60 rounded-xl p-6 border border-white/40">
                      <h3 className="font-heading font-semibold text-xl mb-4 text-oanic-dark">Platform Features</h3>
                      <ul className="space-y-3 text-oanic-gray">
                        <li>• Real-time collaboration tools</li>
                        <li>• Advanced analytics dashboard</li>
                        <li>• API-first architecture</li>
                        <li>• Enterprise SSO integration</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-12 backdrop-blur-lg bg-white/50 rounded-2xl p-8 border border-white/40">
                    <h3 className="font-heading font-semibold text-2xl text-center mb-8 text-oanic-dark">
                      Security & Compliance
                    </h3>
                    <div className="grid md:grid-cols-4 gap-6 text-center">
                      <div>
                        <Shield className="h-12 w-12 mx-auto mb-3 text-oanic-primary" />
                        <h4 className="font-semibold mb-2 text-oanic-dark">SOC 2 Type II</h4>
                        <p className="text-sm text-oanic-gray">Enterprise security standards</p>
                      </div>
                      <div>
                        <Globe className="h-12 w-12 mx-auto mb-3 text-oanic-primary" />
                        <h4 className="font-semibold mb-2 text-oanic-dark">GDPR Compliant</h4>
                        <p className="text-sm text-oanic-gray">Data privacy protection</p>
                      </div>
                      <div>
                        <Award className="h-12 w-12 mx-auto mb-3 text-oanic-primary" />
                        <h4 className="font-semibold mb-2 text-oanic-dark">ISO 27001</h4>
                        <p className="text-sm text-oanic-gray">Information security management</p>
                      </div>
                      <div>
                        <Zap className="h-12 w-12 mx-auto mb-3 text-oanic-primary" />
                        <h4 className="font-semibold mb-2 text-oanic-dark">99.9% Uptime</h4>
                        <p className="text-sm text-oanic-gray">Enterprise reliability</p>
                      </div>
                    </div>
                  </div>
                </div>
              </PitchSection> */}

              {/* Competitive Analysis */}
              <PitchSection>
                <div className="backdrop-blur-xl bg-white/70 rounded-3xl p-8 border border-white/20 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-heading font-bold text-4xl text-oanic-dark mb-4">Competitive Analysis</h2>
                    <p className="text-xl text-oanic-gray max-w-3xl mx-auto">
                      OanicAI's unique blockchain-powered approach delivers superior results compared to traditional
                      platforms
                    </p>
                  </div>
                  <CompetitiveAnalysisTable />
                  <div className="mt-12 grid md:grid-cols-3 gap-8">
                    <div className="text-center p-6 backdrop-blur-lg bg-oanic-primary/10 rounded-xl border border-oanic-primary/20">
                      <h3 className="font-heading font-bold text-3xl text-oanic-primary mb-2">70%</h3>
                      <p className="text-oanic-gray">Cost Reduction vs Competitors</p>
                    </div>
                    <div className="text-center p-6 backdrop-blur-lg bg-oanic-accent/10 rounded-xl border border-oanic-accent/20">
                      <h3 className="font-heading font-bold text-3xl text-oanic-accent mb-2">5x</h3>
                      <p className="text-oanic-gray">Faster Turnaround Time</p>
                    </div>
                    <div className="text-center p-6 backdrop-blur-lg bg-oanic-primary/10 rounded-xl border border-oanic-primary/20">
                      <h3 className="font-heading font-bold text-3xl text-oanic-primary mb-2">98.7%</h3>
                      <p className="text-oanic-gray">Accuracy Rate Achievement</p>
                    </div>
                  </div>
                </div>
              </PitchSection>

              {/* Financial Projections */}
              <PitchSection className="items-start justify-start min-h-0">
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
              </PitchSection>

              {/* Team */}
              <PitchSection className="items-start justify-start min-h-0">
                <div className="backdrop-blur-xl bg-white/70 rounded-3xl p-8 border border-white/20 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-heading font-bold text-4xl text-oanic-dark mb-4">Leadership Team</h2>
                    <p className="text-xl text-oanic-gray max-w-3xl mx-auto">
                      Experienced team with deep expertise in AI, blockchain, and enterprise software
                    </p>
                  </div>
                  <div className="grid md:grid-cols-3 gap-8 mb-12">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-gradient-to-br from-oanic-primary to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/30">
                        <span className="text-white font-heading font-bold text-2xl">OA</span>
                      </div>
                      <h3 className="font-heading font-semibold text-xl mb-2">OanicAI Founder</h3>
                      <p className="text-oanic-gray mb-3">CEO & Co-Founder</p>
                      <p className="text-sm text-oanic-gray">
                        12+ years in full-stack development, former tech lead at Fortune 500 companies
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-24 h-24 bg-gradient-to-br from-oanic-accent to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/30">
                        <span className="text-white font-heading font-bold text-2xl">AI</span>
                      </div>
                      <h3 className="font-heading font-semibold text-xl mb-2">AI/ML Team Lead</h3>
                      <p className="text-oanic-gray mb-3">CTO & Co-Founder</p>
                      <p className="text-sm text-oanic-gray">
                        PhD in Machine Learning, 8+ years at Google AI and OpenAI
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/30">
                        <span className="text-white font-heading font-bold text-2xl">W3</span>
                      </div>
                      <h3 className="font-heading font-semibold text-xl mb-2">Blockchain Architect</h3>
                      <p className="text-oanic-gray mb-3">Head of Engineering</p>
                      <p className="text-sm text-oanic-gray">
                        Former Binance engineer, 6+ years in DeFi and Web3 infrastructure
                      </p>
                    </div>
                  </div>
                  <div className="backdrop-blur-lg bg-gray-50/80 rounded-2xl p-8 border border-white/30">
                    <h3 className="font-heading font-semibold text-2xl mb-6 text-center">Advisory Board</h3>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-semibold text-lg mb-4">Industry Advisors</h4>
                        <ul className="space-y-3 text-oanic-gray">
                          <li>• Former VP of AI at Microsoft</li>
                          <li>• Ex-Head of Data at Uber</li>
                          <li>• Blockchain expert from Ethereum Foundation</li>
                          <li>• Enterprise sales leader from Salesforce</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg mb-4">Investor Network</h4>
                        <ul className="space-y-3 text-oanic-gray">
                          <li>• Tier 1 VC partners</li>
                          <li>• Angel investors from FAANG</li>
                          <li>• Web3 fund managers</li>
                          <li>• Enterprise customer champions</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </PitchSection>

              {/* Roadmap */}
              <PitchSection>
                <div className="backdrop-blur-xl bg-gradient-to-br from-blue-50/80 to-cyan-50/80 rounded-3xl p-8 border border-white/30 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-heading font-bold text-4xl text-oanic-dark mb-4">Product Roadmap</h2>
                    <p className="text-xl text-oanic-gray max-w-3xl mx-auto">
                      Strategic milestones from foundation to global expansion over the next 24 months
                    </p>
                  </div>
                  <RoadmapTimeline />
                  <div className="mt-12 grid md:grid-cols-4 gap-6">
                    {[
                      {
                        phase: "Q1 2025",
                        title: "Platform Launch",
                        desc: "Core labeling platform with basic blockchain integration",
                      },
                      {
                        phase: "Q2 2025",
                        title: "AI Enhancement",
                        desc: "Smart pre-labeling and quality scoring algorithms",
                      },
                      {
                        phase: "Q3 2025",
                        title: "Token Economy",
                        desc: "$OANIC launch with staking and governance features",
                      },
                      {
                        phase: "Q4 2025",
                        title: "Enterprise APIs",
                        desc: "B2B integrations and white-label solutions",
                      },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="text-center p-6 backdrop-blur-lg bg-white/70 rounded-xl shadow-lg border border-white/40"
                      >
                        <div className="text-oanic-primary font-semibold text-sm mb-2">{item.phase}</div>
                        <h4 className="font-heading font-semibold text-lg mb-3">{item.title}</h4>
                        <p className="text-oanic-gray text-sm">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </PitchSection>

              {/* Investment Ask - Removed dark background, added glass theme */}
              <PitchSection>
                <div className="backdrop-blur-xl bg-gradient-to-br from-oanic-primary/10 to-blue-500/10 rounded-3xl p-8 border border-white/30 shadow-xl">
                  <div className="text-center mb-12">
                    <h2 className="font-heading font-bold text-4xl mb-4 text-oanic-dark">Investment Ask</h2>
                    <p className="text-xl text-oanic-gray max-w-3xl mx-auto">
                      Join us in revolutionizing the $1.45B AI data labeling market with blockchain innovation
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-12">
                    <div>
                      <div className="backdrop-blur-lg bg-white/60 rounded-xl p-8 mb-8 border border-white/40">
                        <h3 className="font-heading font-semibold text-2xl mb-6 text-oanic-dark">
                          Funding Requirements
                        </h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center py-3 border-b border-gray-200/50">
                            <span>Series A Round</span>
                            <span className="font-semibold">$5M</span>
                          </div>
                          <div className="flex justify-between items-center py-3 border-b border-gray-200/50">
                            <span>Pre-Money Valuation</span>
                            <span className="font-semibold">$20M</span>
                          </div>
                          <div className="flex justify-between items-center py-3 border-b border-gray-200/50">
                            <span>Equity Offered</span>
                            <span className="font-semibold">20%</span>
                          </div>
                          <div className="flex justify-between items-center py-3">
                            <span>Use of Funds</span>
                            <span className="font-semibold">24 months runway</span>
                          </div>
                        </div>
                      </div>
                      <div className="backdrop-blur-lg bg-white/60 rounded-xl p-8 border border-white/40">
                        <h3 className="font-heading font-semibold text-2xl mb-6 text-oanic-dark">Fund Allocation</h3>
                        <div className="space-y-4">
                          <div className="flex items-center gap-4">
                            <div className="w-4 h-4 bg-oanic-accent rounded-full"></div>
                            <span>Product Development (20%)</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-4 h-4 bg-blue-400 rounded-full"></div>
                            <span>Team Expansion (30%)</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                            <span>Marketing & Sales (40%)</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-4 h-4 bg-red-400 rounded-full"></div>
                            <span>Operations (10%)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="backdrop-blur-lg bg-white/60 rounded-xl p-8 mb-8 border border-white/40">
                        <h3 className="font-heading font-semibold text-2xl mb-6 text-oanic-dark">
                          Investment Highlights
                        </h3>
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-oanic-accent mt-1 flex-shrink-0" />
                            <span className="text-oanic-gray">First-mover advantage in blockchain data labeling</span>
                          </div>
                          <div className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-oanic-accent mt-1 flex-shrink-0" />
                            <span className="text-oanic-gray">Proven traction with 25+ enterprise pilots</span>
                          </div>
                          <div className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-oanic-accent mt-1 flex-shrink-0" />
                            <span className="text-oanic-gray">Strong unit economics with 75% gross margins</span>
                          </div>
                          <div className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-oanic-accent mt-1 flex-shrink-0" />
                            <span className="text-oanic-gray">Experienced team with proven track record</span>
                          </div>
                          <div className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-oanic-accent mt-1 flex-shrink-0" />
                            <span className="text-oanic-gray">Clear path to $50M+ ARR by Year 3</span>
                          </div>
                        </div>
                      </div>
                      <div className="backdrop-blur-lg bg-white/60 rounded-xl p-8 border border-white/40">
                        <h3 className="font-heading font-semibold text-2xl mb-6 text-oanic-dark">
                          Contact Information
                        </h3>
                        <div className="space-y-4">
                          {/* <div className="flex items-center gap-3">
                            <Mail className="h-5 w-5 text-oanic-gray" />
                            <span>investors@oanicai.com</span>
                          </div> */}
                          <div className="flex items-center gap-3">
                            <Linkedin className="h-5 w-5 text-oanic-gray" />
                            <span>linkedin.com/company/oanic-ai</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <X className="h-5 w-5 text-oanic-gray" />
                            <span>@oanic_ai</span>
                          </div>
                        </div>
                        <div className="mt-6 pt-6 border-t border-gray-200/50">
                          <button className="w-full bg-oanic-accent hover:bg-oanic-accent/90 text-white font-semibold py-3 px-6 rounded-full transition-colors backdrop-blur-sm">
                            Schedule Meeting
                          </button>
                        </div>
                      </div>
                    </div>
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
