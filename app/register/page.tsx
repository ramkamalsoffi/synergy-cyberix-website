"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, User, Mail, Lock, Building } from "lucide-react"
import { FooterSection } from "@/components/footer-section"
import { useState } from "react"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    password: '',
    confirmPassword: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle registration logic here
    alert('Registration functionality will be implemented!')
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div 
      className="min-h-screen relative flex flex-col"
      style={{
        backgroundImage: "url('/hero/middle-0.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      {/* Navigation Header */}
      <header className="fixed left-0 right-0 z-40 flex items-center justify-between py-3 px-6 lg:px-12 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center">
          <div className="w-48 h-20 rounded flex items-center justify-center">
            <img 
              src="/Cybersecurity research-01.png" 
              alt="Cyberix Logo" 
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-10">
          <a href="/" className="text-white hover:text-orange-400 transition-colors text-lg font-medium" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '500' }}>
            Home
          </a>
          <a href="/#about-us" className="text-white hover:text-orange-400 transition-colors text-lg font-medium" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '500' }}>
            About us
          </a>
          <a href="/#why-choose" className="text-white hover:text-orange-400 transition-colors text-lg font-medium" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '500' }}>
            Services
          </a>
          <a href="/#warning" className="text-white hover:text-orange-400 transition-colors text-lg font-medium" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '500' }}>
            Contact us
          </a>
        </nav>

        <Button 
          onClick={() => window.location.href = '/'}
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg text-lg font-semibold cursor-pointer" 
          style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '600' }}
        >
          Login
        </Button>
      </header>

      {/* Main Content */}
      <div className="relative pt-24 pb-16 min-h-[80vh]">
        {/* Orange decorative element in top-left corner */}
        <div className="absolute top-8 left-8 w-20 h-20 bg-orange-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-12 left-12 w-12 h-12 bg-orange-400/30 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        <div className="w-full max-w-4xl mx-auto px-4">
          {/* Back Button */}
          <div className="mb-8">
            <Button 
              onClick={() => window.history.back()}
              variant="ghost"
              className="text-white hover:text-orange-400 hover:bg-white/10 p-2"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>

          <div className="text-center mb-12 animate-slide-up">
            <h1 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '700' }}>
              Create Your <span className="text-orange-500">CyberIx Account</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '400' }}>
              Join thousands of security professionals protecting their organizations
            </p>
          </div>

          {/* Registration Form */}
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '600' }}>
                  Get Started Today
                </CardTitle>
                <CardDescription className="text-gray-300" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '400' }}>
                  Start your free security assessment
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-white" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '500' }}>
                        First Name
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="firstName"
                          name="firstName"
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="pl-10 bg-white/10 border-white/20 text-white placeholder-gray-400 focus:border-orange-500"
                          placeholder="Enter your first name"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-white" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '500' }}>
                        Last Name
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="lastName"
                          name="lastName"
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="pl-10 bg-white/10 border-white/20 text-white placeholder-gray-400 focus:border-orange-500"
                          placeholder="Enter your last name"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '500' }}>
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="pl-10 bg-white/10 border-white/20 text-white placeholder-gray-400 focus:border-orange-500"
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-white" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '500' }}>
                      Company (Optional)
                    </Label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="pl-10 bg-white/10 border-white/20 text-white placeholder-gray-400 focus:border-orange-500"
                        placeholder="Enter your company name"
                      />
                    </div>
                  </div>

                  {/* Password Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-white" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '500' }}>
                        Password
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="password"
                          name="password"
                          type="password"
                          required
                          value={formData.password}
                          onChange={handleInputChange}
                          className="pl-10 bg-white/10 border-white/20 text-white placeholder-gray-400 focus:border-orange-500"
                          placeholder="Create a password"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-white" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '500' }}>
                        Confirm Password
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type="password"
                          required
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          className="pl-10 bg-white/10 border-white/20 text-white placeholder-gray-400 focus:border-orange-500"
                          placeholder="Confirm your password"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button 
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                    style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '600' }}
                  >
                    Create Account
                  </Button>
                </form>

                {/* Login Link */}
                <div className="text-center mt-6">
                  <p className="text-gray-400" style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: '400' }}>
                    Already have an account?{' '}
                    <a href="/login" className="text-orange-400 hover:text-orange-300 font-medium">
                      Sign in here
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto">
        <FooterSection />
      </div>
    </div>
  )
}
