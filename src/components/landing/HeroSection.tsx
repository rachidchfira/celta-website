'use client'

import { Button } from '@/components/ui/button'
import { 
  Users, 
  Target, 
  Star, 
  MessageCircle, 
  Award, 
  Play
} from 'lucide-react'
import { AnimatedSection } from './AnimatedSection'
import { getWhatsAppLink } from './constants'

// Credential Badge Component
function CredentialBadge({ text }: { text: string }) {
  return (
    <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md border border-[#d4cdc0]">
      <Award className="w-4 h-4 text-[#c9a84c]" />
      <span className="font-body text-sm text-[#0e0c0a]">{text}</span>
    </div>
  )
}

// Instructor Avatar Component
function InstructorAvatar() {
  return (
    <div className="relative inline-flex items-center justify-center">
      <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-[#c9a84c] to-[#b85c38] p-1">
        <div className="w-full h-full rounded-full overflow-hidden">
          <img 
            src="/instructor.jpeg" 
            alt="Rachid Chfirra - CELTA Prep Instructor"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="absolute -bottom-2 -right-2 bg-[#c9a84c] rounded-full p-2">
        <Award className="w-5 h-5 text-[#0e0c0a]" />
      </div>
    </div>
  )
}

export function HeroSection() {
  return (
    <>
      <header className="relative overflow-hidden pt-16">
        {/* Decorative background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#e8e0d0] via-[#f5f0e8] to-[#e8e0d0]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a84c]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#b85c38]/10 rounded-full blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Copy */}
            <div className="text-center lg:text-left">
              <AnimatedSection className="stagger-1">
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#0e0c0a] leading-tight mb-6">
                  Pass CELTA on Your First Attempt — Even If You&apos;ve Never Taught Before
                </h1>
              </AnimatedSection>
              
              <AnimatedSection className="stagger-2">
                <p className="font-body text-lg md:text-xl text-[#6b6560] mb-8 max-w-2xl mx-auto lg:mx-0">
                  <span className="text-[#0e0c0a] font-semibold">94% of our students pass CELTA on their first attempt.</span> The difference? They stopped trying to figure it out alone and started preparing with someone who&apos;s already done it.
                </p>
              </AnimatedSection>
              
              <AnimatedSection className="stagger-3">
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                  <Button
                    asChild
                    size="lg"
                    className="font-body font-semibold text-lg px-8 py-7 bg-[#c9a84c] text-[#0e0c0a] hover:bg-[#b8973b]"
                  >
                    <a href="/course">
                      <Play className="w-5 h-5 mr-2" />
                      Preview Course
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="font-body font-semibold text-lg px-8 py-7 border-[#0e0c0a] text-[#0e0c0a] hover:bg-[#0e0c0a] hover:text-[#f5f0e8]"
                  >
                    <a href={getWhatsAppLink("Hi Rachid, I want to learn more about CELTA Prep Morocco")} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Free Consultation
                    </a>
                  </Button>
                </div>
              </AnimatedSection>
              
              <AnimatedSection className="stagger-4">
                <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-sm font-body text-[#6b6560]">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#c9a84c]" />
                    <span><strong className="text-[#0e0c0a]">47</strong> teachers trained</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-[#c9a84c]" />
                    <span><strong className="text-[#0e0c0a]">94%</strong> pass rate (first attempt)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-[#c9a84c]" />
                    <span><strong className="text-[#0e0c0a]">4.9/5</strong> student rating</span>
                  </div>
                </div>
              </AnimatedSection>
            </div>
            
            {/* Hero Visual - Instructor Card */}
            <AnimatedSection className="stagger-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/20 to-[#b85c38]/20 rounded-3xl transform rotate-3" />
                <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-[#d4cdc0]">
                  <div className="text-center mb-6">
                    <p className="font-body text-sm text-[#6b6560] uppercase tracking-wider mb-2">Your Instructor</p>
                    <InstructorAvatar />
                    <h3 className="font-display text-2xl font-bold text-[#0e0c0a] mt-4">Rachid Chfirra</h3>
                    <p className="font-body text-[#b85c38]">CELTA Certified | DELTA Candidate</p>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <CredentialBadge text="CELTA Certified" />
                    <CredentialBadge text="TESOL" />
                    <CredentialBadge text="Train the Trainer" />
                    <CredentialBadge text="B.A. Linguistics" />
                    <CredentialBadge text="5+ Years EFL" />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </header>
    </>
  )
}
