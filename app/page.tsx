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
        <SidebarNavigation />
        <Footer />
        <BottomNavigation />
        <main className="main-content-with-sidebar sidebar-close transition-all duration-300 ease-in-out flex items-center justify-center"> {/* Centered main section */}
          <div className="max-w-5xl mx-auto px-4 pt-6">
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
                        Master AI data labeling through OanicAI Academy, get certified, and start earning $OANIC tokens
                        from real AI projects. No experience required.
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
                        Decentralized storage with true data ownership, granular permission control, and up to 70% cost
                        reduction compared to traditional cloud storage.
                      </p>
                    </div>
                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        <TrendingUp className="h-6 w-6 text-blue-500" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-oanic-dark mb-3">99.5% Accuracy</h3>
                      <p className="text-oanic-gray text-sm leading-relaxed">
                        Multi-stage validation with consensus-driven quality control, AI anomaly detection, and
                        continuous feedback loops ensure industry-leading accuracy.
                      </p>
                    </div>

                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
                      <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        <Zap className="h-6 w-6 text-green-500" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-oanic-dark mb-3">AI-Augmented Labeling</h3>
                      <p className="text-oanic-gray text-sm leading-relaxed">
                        Smart pre-labeling and AI suggestions accelerate the process while human oversight ensures
                        refined accuracy at every step.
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
                        Convert labeled datasets into NFTs with immutable provenance, authenticity verification, and new
                        monetization opportunities for data creators.
                      </p>
                    </div>

                    <div className="backdrop-blur-lg bg-white/60 rounded-2xl p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all hover:bg-white/70">
                      <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        <Users className="h-6 w-6 text-orange-500" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-oanic-dark mb-3">Global Talent Grid</h3>
                      <p className="text-oanic-gray text-sm leading-relaxed">
                        AI-matching system pairs tasks with top-performers worldwide, delivering human precision with
                        real-time availability and skill scoring.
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
              <PitchSection>
                <div className="backdrop-blur-xl bg-white/80 rounded-3xl p-8 border border-white/30 shadow-xl">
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

              {/* Solution - Removed dark background, added glass theme */}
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
              {/* <PitchSection>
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
                            <h4 className="font-semibold text-lg">Data Labeling Services (70%)</h4>
                          </div>
                          <p className="text-oanic-gray mb-3">Pay-per-annotation model with enterprise contracts</p>
                          <div className="text-sm text-oanic-gray">
                            $0.03-$0.60 per annotation vs $0.10-$2.00 competitors
                          </div>
                        </div>
                        <div className="backdrop-blur-lg bg-gray-50/80 rounded-xl p-6 border border-white/30">
                          <div className="flex items-center gap-3 mb-3">
                            <Coins className="h-6 w-6 text-oanic-accent" />
                            <h4 className="font-semibold text-lg">Platform Fees (15%)</h4>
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
                            <h4 className="font-semibold text-lg">Training & Certification (5%)</h4>
                          </div>
                          <p className="text-oanic-gray mb-3">OanicAI Academy courses and certifications</p>
                          <div className="text-sm text-oanic-gray">$99-$499 per course</div>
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
              </PitchSection> */}

             {/* sectiondeck from oalogos */}
            </VerticalSectionContainer>
          </div>
        </main>
      </div>
    </PitchDeckProvider>
  )
}
