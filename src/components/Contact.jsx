import React, { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Mail, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

const Contact = () => {
  const form = useRef()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: false,
    message: ''
  })

  // EmailJS configuration - Replace these with your actual EmailJS credentials
  const EMAILJS_SERVICE_ID = 'service_tmfp77t' // Replace with your EmailJS service ID
  const EMAILJS_TEMPLATE_ID = 'template_ry4hmks' // Replace with your EmailJS template ID
  const EMAILJS_PUBLIC_KEY = 'E5kZRDTUW8F0NGLqR' // Replace with your EmailJS public key

  // Check if EmailJS is configured
  const isEmailJSConfigured = 
    EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' && 
    EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' && 
    EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY'

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    // Clear status when user starts typing
    if (status.success || status.error) {
      setStatus({ loading: false, success: false, error: false, message: '' })
    }
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      setStatus({ loading: false, success: false, error: true, message: 'Please enter your name' })
      return false
    }
    if (!formData.email.trim()) {
      setStatus({ loading: false, success: false, error: true, message: 'Please enter your email' })
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setStatus({ loading: false, success: false, error: true, message: 'Please enter a valid email address' })
      return false
    }
    if (!formData.message.trim()) {
      setStatus({ loading: false, success: false, error: true, message: 'Please enter your message' })
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    // Check if EmailJS is configured
    if (!isEmailJSConfigured) {
      setStatus({ 
        loading: false, 
        success: false, 
        error: true, 
        message: 'EmailJS is not configured yet. Please contact me directly at juhaerhakim@gmail.com or set up EmailJS credentials.' 
      })
      return
    }

    setStatus({ loading: true, success: false, error: false, message: 'Sending message...' })

    try {
      // Initialize EmailJS with your public key
      emailjs.init(EMAILJS_PUBLIC_KEY)

      // Send email using EmailJS
      const result = await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form.current,
        EMAILJS_PUBLIC_KEY
      )

      console.log('Email sent successfully:', result.text)
      
      setStatus({ 
        loading: false, 
        success: true, 
        error: false, 
        message: 'Thank you! Your message has been sent successfully. I\'ll get back to you soon!' 
      })
      
      // Reset form
      setFormData({ name: '', email: '', message: '' })
      
    } catch (error) {
      console.error('Failed to send email:', error)
      setStatus({ 
        loading: false, 
        success: false, 
        error: true, 
        message: 'Sorry, there was an error sending your message. Please try again or contact me directly at juhaerhakim@gmail.com' 
      })
    }
  }

  return (
    <section className="py-24 relative overflow-hidden bg-white dark:bg-background-dark" id="contacts">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row gap-16">
          {/* Contact Info */}
          <div className="w-full md:w-1/3">
            <div className="flex items-center mb-6">
              <div className="h-0.5 w-12 bg-primary mr-4"></div>
              <p className="text-lg font-medium text-gray-600 dark:text-gray-400">Contacts</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-8 leading-tight">
              Have a project?<br/>Let's talk!
            </h2>
            
            {/* Contact Details */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <a 
                  href="mailto:juhaerhakim@gmail.com" 
                  className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
                >
                  juhaerhakim@gmail.com
                </a>
              </div>
            </div>

            {/* Status Messages */}
            {status.message && (
              <div className={`flex items-center gap-2 p-4 rounded-lg mb-4 ${
                status.success 
                  ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800' 
                  : status.error 
                    ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800'
                    : 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
              }`}>
                {status.loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {status.success && <CheckCircle className="w-4 h-4" />}
                {status.error && <AlertCircle className="w-4 h-4" />}
                <span className="text-sm">{status.message}</span>
              </div>
            )}
          </div>

          {/* Contact Form */}
          <div className="w-full md:w-2/3">
            <form ref={form} onSubmit={handleSubmit} className="space-y-8">
              <div className="group">
                <label 
                  className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-primary transition-colors" 
                  htmlFor="name"
                >
                  Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={status.loading}
                  className="w-full bg-transparent border-0 border-b border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white focus:border-primary focus:ring-0 px-0 py-2 transition-colors placeholder:text-gray-400 rounded-none disabled:opacity-50"
                />
              </div>
              
              <div className="group">
                <label 
                  className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-primary transition-colors" 
                  htmlFor="email"
                >
                  Email *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={status.loading}
                  className="w-full bg-transparent border-0 border-b border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white focus:border-primary focus:ring-0 px-0 py-2 transition-colors placeholder:text-gray-400 rounded-none disabled:opacity-50"
                />
              </div>
              
              <div className="group">
                <label 
                  className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-primary transition-colors" 
                  htmlFor="message"
                >
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={status.loading}
                  className="w-full bg-transparent border-0 border-b border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white focus:border-primary focus:ring-0 px-0 py-2 transition-colors resize-none placeholder:text-gray-400 rounded-none disabled:opacity-50"
                />
              </div>

              <Button 
                type="submit"
                disabled={status.loading}
                className="bg-primary hover:bg-primary/90 text-white font-medium py-3 px-10 shadow-lg transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {status.loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact