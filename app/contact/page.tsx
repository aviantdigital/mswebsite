"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { MapPin, Phone, Mail, Send, Loader2, CheckCircle, AlertCircle, Home, ArrowRight, Clock } from "lucide-react"
import { useState, useCallback, useMemo, memo } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useIsomorphicLayoutEffect } from "@/lib/hooks/use-isomorphic-layout-effect"
import { AbstractBackground } from "@/components/abstract-background"
import { FileUpload } from "@/components/file-upload"
import { FormInput } from "@/components/form-input"

// Define a type for the attachment
type Attachment = {
  path: string;
  url: string;
  name: string;
  size: number;
  type: string;
};

// Define a type for the form state
type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  projectStage: string;
  projectType: string;
  projectCity: string;
  message: string;
  attachments: Attachment[];
};

// Update the INITIAL_FORM_STATE with proper typing
const INITIAL_FORM_STATE: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  projectStage: "",
  projectType: "",
  projectCity: "",
  message: "",
  attachments: []
};

// Memoized location card component to prevent unnecessary re-renders
const LocationCard = memo(({ city, country, address }: { city: string; country: string; address?: string }) => (
  <div className="p-5 sm:p-6 contact-item-bg rounded-xl sm:rounded-2xl transition-all duration-300 hover:translate-x-2 hover:shadow-md hover:shadow-primary/5 border border-primary/10 shadow-sm group">
    <div className="flex items-start space-x-4">
      <div className="flex-shrink-0 mt-1">
        <div className="h-10 sm:h-12 w-1.5 bg-gradient-to-b from-primary/80 to-primary/40 rounded-full group-hover:h-12 sm:group-hover:h-14 transition-all duration-300" />
      </div>
      <div className="space-y-1">
        <div className="flex items-center">
          <MapPin className="w-4 h-4 text-primary mr-1.5 flex-shrink-0" />
          <p className="font-semibold text-base sm:text-lg contact-item-text">{city}</p>
        </div>
        <p className="text-sm sm:text-base contact-item-subtext">{country}</p>
        {address && (
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-xs">{address}</p>
        )}
      </div>
    </div>
  </div>
));
LocationCard.displayName = "LocationCard";

// Memoized contact detail component
const ContactDetail = memo(({ href, icon, text, label }: { href: string; icon: React.ReactNode; text: string; label?: string }) => (
  <a 
    href={href}
    className="flex items-center space-x-3 sm:space-x-4 p-4 sm:p-5 contact-item-bg rounded-lg sm:rounded-xl cursor-pointer hover:bg-primary/5 dark:hover:bg-primary/10 transition-all duration-300 border border-primary/10 shadow-sm group"
  >
    <div className="p-2.5 sm:p-3.5 contact-item-icon-bg rounded-lg bg-primary/5 transition-colors flex-shrink-0">
      {icon}
    </div>
    <div>
      {label && <p className="text-xs text-muted-foreground mb-1">{label}</p>}
      <p className="text-base sm:text-lg font-medium break-all sm:break-normal contact-item-text group-hover:text-primary transition-colors">{text}</p>
    </div>
  </a>
));
ContactDetail.displayName = "ContactDetail";

// Create a custom hook for form handling to isolate state updates
function useContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedInput, setFocusedInput] = useState("");
  const [formState, setFormState] = useState<FormState>(INITIAL_FORM_STATE);
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormState(prev => ({
      ...prev,
      [id]: id !== 'attachments' ? value : prev.attachments
    }));
  }, []);

  const validateForm = useCallback(() => {
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formState.email)) {
      setErrorMessage("Please enter a valid email address");
      return false;
    }

    // Basic phone validation (accepts various formats)
    const phoneRegex = /^[\d\s\-\(\)\.+]+$/;
    if (formState.phone && !phoneRegex.test(formState.phone)) {
      setErrorMessage("Please enter a valid phone number");
      return false;
    }

    return true;
  }, [formState.email, formState.phone]);

  const handleFileUploadComplete = useCallback((files: Attachment[]) => {
    setFormState(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...files]
    }));
  }, []);

  const handleRemoveAttachment = useCallback((index: number) => {
    setFormState(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionStatus("idle");
    setErrorMessage("");
    
    // Validate form
    if (!validateForm()) {
      setSubmissionStatus("error");
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Check if there are any pending file uploads
      const pendingUploads = formState.attachments.filter(attachment => !attachment.url);
      
      // If there are pending uploads, handle them first
      if (pendingUploads.length > 0) {
        setErrorMessage("Please wait for all files to finish uploading before submitting the form.");
        setSubmissionStatus("error");
        setIsSubmitting(false);
        return;
      }
      
      // Use our API route instead of directly calling Zapier
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formState.firstName,
          lastName: formState.lastName,
          email: formState.email,
          phone: formState.phone,
          projectStage: formState.projectStage || "Not specified",
          projectType: formState.projectType || "Not specified",
          projectCity: formState.projectCity || "Not specified",
          message: formState.message,
          attachments: formState.attachments
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `Submission failed with status: ${response.status}`);
      }

      // Handle successful submission
      setSubmissionStatus("success");
      setShowSuccessModal(true);
      
      // Reset form state
      setFormState(INITIAL_FORM_STATE);
      
      // Scroll to top of the page to ensure the success message is visible
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmissionStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }, [formState, validateForm]);

  const handleSelectChange = useCallback((value: string, field: string) => {
    setFormState(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleFocus = useCallback((field: string) => {
    setFocusedInput(field);
  }, []);

  const handleBlur = useCallback(() => {
    setFocusedInput("");
  }, []);

  const closeSuccessModal = useCallback(() => {
    setShowSuccessModal(false);
    setSubmissionStatus("idle");
  }, []);

  return {
    isSubmitting,
    focusedInput,
    formState,
    submissionStatus,
    errorMessage,
    showSuccessModal,
    handleInputChange,
    handleSubmit,
    handleSelectChange,
    handleFocus,
    handleBlur,
    handleFileUploadComplete,
    handleRemoveAttachment,
    closeSuccessModal
  };
}

// Success Modal Component
const SuccessModal = memo(({ onClose }: { onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-md w-full p-6 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary/60 via-primary to-primary/60" />
        
        <div className="text-center mb-6">
          <div className="mx-auto w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4 shadow-inner shadow-green-200 dark:shadow-green-900/20">
            <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Thank You!</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Your message has been sent successfully.
          </p>
        </div>
        
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 mb-6 border border-gray-100 dark:border-gray-800">
          <h3 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center">
            <ArrowRight className="h-4 w-4 mr-2 text-primary" />
            What happens next?
          </h3>
          <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
            <li className="flex items-start">
              <div className="min-w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center mr-3 mt-0.5">
                <span className="text-xs font-medium text-primary">1</span>
              </div>
              <span>Our team will review your inquiry within 24-48 hours</span>
            </li>
            <li className="flex items-start">
              <div className="min-w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center mr-3 mt-0.5">
                <span className="text-xs font-medium text-primary">2</span>
              </div>
              <span>You'll receive a confirmation email at the address you provided</span>
            </li>
            <li className="flex items-start">
              <div className="min-w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center mr-3 mt-0.5">
                <span className="text-xs font-medium text-primary">3</span>
              </div>
              <span>A representative will contact you to discuss your project in detail</span>
            </li>
          </ul>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            onClick={onClose}
            variant="outline"
            className="flex-1 border-gray-200 dark:border-gray-700"
          >
            Close
          </Button>
          <Button 
            onClick={() => window.location.href = '/'}
            className="flex-1 bg-primary hover:bg-primary/90 text-white"
          >
            <Home className="mr-2 h-4 w-4" />
            Return Home
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
});
SuccessModal.displayName = "SuccessModal";

export default function ContactPage() {
  // Use reduced motion preference for accessibility and performance
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  
  // Check if device is mobile for conditional rendering
  useIsomorphicLayoutEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const {
    isSubmitting,
    focusedInput,
    formState,
    submissionStatus,
    errorMessage,
    showSuccessModal,
    handleInputChange,
    handleSubmit,
    handleSelectChange,
    handleFocus,
    handleBlur,
    handleFileUploadComplete,
    handleRemoveAttachment,
    closeSuccessModal
  } = useContactForm();

  // Memoize location data to prevent unnecessary re-renders
  const locationCards = useMemo(() => [
    { 
      city: "Toronto", 
      country: "Ontario, Canada"
    },
    { 
      city: "Fort Lauderdale", 
      country: "United States"
    }
  ], []);

  // Animation variants for staggered animations
  const containerAnimation = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
        when: "beforeChildren"
      }
    }
  }), []);

  const itemAnimation = useMemo(() => ({
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.5,
        ease: "easeOut"
      }
    }
  }), [prefersReducedMotion]);

  return (
    <div className="relative min-h-screen">
      {/* Background that covers the entire page */}
      <AbstractBackground className="z-0" />
      
      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <SuccessModal onClose={closeSuccessModal} />
        )}
      </AnimatePresence>
      
      {/* Content with proper z-index to appear above background */}
      <main className="relative z-10 flex flex-col min-h-screen">
        <SiteHeader />
        
        {/* Main content */}
        <div className="flex-grow">
          <div className="container mx-auto px-4 py-8 md:py-12 pt-20 md:pt-24">
            <section className="container px-4 py-4 sm:py-8">
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={containerAnimation}
                className="max-w-4xl mx-auto text-center mb-8 sm:mb-16"
              >
                <motion.h1 
                  variants={itemAnimation}
                  className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 contact-heading"
                >
                  Contact <span className="text-primary">Miami Stairs</span>
                </motion.h1>
                <motion.div 
                  variants={itemAnimation}
                  className="w-24 h-1 bg-primary/50 mx-auto" 
                />
              </motion.div>

              <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12">
                  {/* Contact Information */}
                  <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={containerAnimation}
                    className="space-y-4 sm:space-y-8"
                  >
                    <motion.div variants={itemAnimation}>
                      <Card className="backdrop-blur-sm contact-card shadow-lg border-primary/5 hover:border-primary/10 transition-all duration-300">
                        <CardContent className="p-5 sm:p-8">
                          <h2 className="text-xl sm:text-2xl font-semibold mb-5 sm:mb-8 flex items-center contact-title border-b pb-4 border-primary/10">
                            <div className="p-2 rounded-lg bg-primary/10 mr-3">
                              <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                            </div>
                            Our Locations
                          </h2>
                          <div className="space-y-4 sm:space-y-6">
                            {locationCards.map((location) => (
                              <LocationCard 
                                key={location.city}
                                city={location.city}
                                country={location.country}
                              />
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    <motion.div variants={itemAnimation}>
                      <Card className="backdrop-blur-sm contact-card shadow-lg border-primary/5 hover:border-primary/10 transition-all duration-300">
                        <CardContent className="p-5 sm:p-8">
                          <h2 className="text-xl sm:text-2xl font-semibold mb-5 sm:mb-8 flex items-center contact-title border-b pb-4 border-primary/10">
                            <div className="p-2 rounded-lg bg-primary/10 mr-3">
                              <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                            </div>
                            Contact Details
                          </h2>
                          <div className="space-y-4 sm:space-y-6">
                            <ContactDetail 
                              href="tel:3055078886"
                              icon={<Phone className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />}
                              text="(305) 507-8886"
                              label="Phone"
                            />
                            <ContactDetail 
                              href="mailto:info@miamistairs.com"
                              icon={<Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />}
                              text="info@miamistairs.com"
                              label="Email"
                            />
                            
                            <div className="mt-6">
                              <Button 
                                className="w-full h-12 sm:h-14 bg-primary text-white dark:bg-primary/30 hover:bg-primary/90 dark:hover:bg-primary/50 transition-all duration-300 text-base font-semibold border border-primary/50 shadow-md hover:shadow-primary/20 relative overflow-hidden group"
                                onClick={() => window.location.href = 'tel:3055078886'}
                              >
                                <Phone className="mr-2 h-4 w-4" />
                                <span>Call Us Now</span>
                                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 -translate-x-full group-hover:translate-x-full transition-all duration-1000 ease-out" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>

                  {/* Contact Form */}
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerAnimation}
                  >
                    <motion.div variants={itemAnimation}>
                      <Card className="backdrop-blur-sm contact-card shadow-lg">
                        <CardContent className="p-4 sm:p-8">
                          <h2 className="text-xl sm:text-2xl font-semibold mb-2 contact-title">Contact Us</h2>
                          <p className="text-sm sm:text-base contact-description mb-6 sm:mb-8">
                            Let's discuss your project and bring your vision to life.
                          </p>
                          
                          <AnimatePresence>
                            {submissionStatus === "success" && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className="mb-6"
                              >
                                <Alert className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900 border-l-4 border-l-green-500 shadow-sm">
                                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                  <AlertTitle className="text-green-800 dark:text-green-400 text-lg font-medium">Message Sent!</AlertTitle>
                                  <AlertDescription className="text-green-700 dark:text-green-300">
                                    <p>Your message has been sent successfully. We'll get back to you soon!</p>
                                    <p className="mt-2 text-sm">Check your email for a confirmation and next steps.</p>
                                    <div className="mt-3 text-sm">
                                      <button 
                                        onClick={closeSuccessModal}
                                        className="text-green-700 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 font-medium underline underline-offset-4"
                                      >
                                        View Details
                                      </button>
                                    </div>
                                  </AlertDescription>
                                </Alert>
                              </motion.div>
                            )}
                            
                            {submissionStatus === "error" && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="mb-6"
                              >
                                <Alert className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900">
                                  <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                                  <AlertTitle className="text-red-800 dark:text-red-400">Error</AlertTitle>
                                  <AlertDescription className="text-red-700 dark:text-red-300">
                                    {errorMessage || "There was an error sending your message. Please try again."}
                                  </AlertDescription>
                                </Alert>
                              </motion.div>
                            )}
                          </AnimatePresence>
                          
                          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                            {/* Name fields in a grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <FormInput
                                id="firstName"
                                value={formState.firstName}
                                onChange={handleInputChange as (e: React.ChangeEvent<HTMLInputElement>) => void}
                                required
                                onFocus={() => handleFocus("firstName")}
                                onBlur={handleBlur}
                                label="First Name"
                                isFocused={focusedInput === "firstName"}
                              />
                              <FormInput
                                id="lastName"
                                value={formState.lastName}
                                onChange={handleInputChange as (e: React.ChangeEvent<HTMLInputElement>) => void}
                                required
                                onFocus={() => handleFocus("lastName")}
                                onBlur={handleBlur}
                                label="Last Name"
                                isFocused={focusedInput === "lastName"}
                              />
                            </div>

                            {/* Contact information */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <FormInput
                                id="email"
                                type="email"
                                value={formState.email}
                                onChange={handleInputChange as (e: React.ChangeEvent<HTMLInputElement>) => void}
                                required
                                onFocus={() => handleFocus("email")}
                                onBlur={handleBlur}
                                label="Email"
                                isFocused={focusedInput === "email"}
                              />
                              <FormInput
                                id="phone"
                                type="tel"
                                value={formState.phone}
                                onChange={handleInputChange as (e: React.ChangeEvent<HTMLInputElement>) => void}
                                onFocus={() => handleFocus("phone")}
                                onBlur={handleBlur}
                                label="Phone"
                                isFocused={focusedInput === "phone"}
                              />
                            </div>

                            {/* Project Stage */}
                            <div className="relative">
                              <Select
                                value={formState.projectStage}
                                onValueChange={(value) => handleSelectChange(value, 'projectStage')}
                              >
                                <SelectTrigger 
                                  className="border-primary/20 focus:border-primary h-12 sm:h-14 pt-3 sm:pt-4 text-base bg-transparent"
                                  onFocus={() => handleFocus("projectStage")}
                                  onBlur={handleBlur}
                                >
                                  <SelectValue placeholder="" />
                                </SelectTrigger>
                                <SelectContent
                                  position="popper"
                                  sideOffset={4}
                                  align="start"
                                  avoidCollisions={false}
                                  className="w-[var(--radix-select-trigger-width)] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md"
                                >
                                  <SelectItem value="design">Design</SelectItem>
                                  <SelectItem value="demo-foundation">Demo/Foundation</SelectItem>
                                  <SelectItem value="framing">Framing</SelectItem>
                                  <SelectItem value="rough-ins">Rough-Ins</SelectItem>
                                  <SelectItem value="finishing">Finishing</SelectItem>
                                </SelectContent>
                              </Select>
                              <label
                                className={`absolute left-3 transition-all duration-200 text-sm pointer-events-none ${
                                  focusedInput === "projectStage" || formState.projectStage
                                    ? "top-1 sm:top-2 text-xs text-primary"
                                    : "top-3 sm:top-4 text-muted-foreground"
                                }`}
                              >
                                Stage of Your Project?
                              </label>
                            </div>

                            {/* Project Type */}
                            <div className="relative">
                              <Select
                                value={formState.projectType}
                                onValueChange={(value) => handleSelectChange(value, 'projectType')}
                              >
                                <SelectTrigger 
                                  className="border-primary/20 focus:border-primary h-12 sm:h-14 pt-3 sm:pt-4 text-base bg-transparent"
                                  onFocus={() => handleFocus("projectType")}
                                  onBlur={handleBlur}
                                >
                                  <SelectValue placeholder="" />
                                </SelectTrigger>
                                <SelectContent
                                  position="popper"
                                  sideOffset={4}
                                  align="start"
                                  avoidCollisions={false}
                                  className="w-[var(--radix-select-trigger-width)] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md"
                                >
                                  <SelectItem value="new-build">New Build</SelectItem>
                                  <SelectItem value="renovation">Renovation</SelectItem>
                                </SelectContent>
                              </Select>
                              <label
                                className={`absolute left-3 transition-all duration-200 text-sm pointer-events-none ${
                                  focusedInput === "projectType" || formState.projectType
                                    ? "top-1 sm:top-2 text-xs text-primary"
                                    : "top-3 sm:top-4 text-muted-foreground"
                                }`}
                              >
                                What Type of Project?
                              </label>
                            </div>

                            {/* Project City */}
                            <FormInput
                              id="projectCity"
                              value={formState.projectCity}
                              onChange={handleInputChange as (e: React.ChangeEvent<HTMLInputElement>) => void}
                              onFocus={() => handleFocus("projectCity")}
                              onBlur={handleBlur}
                              label="What City is your Project In?"
                              isFocused={focusedInput === "projectCity"}
                            />

                            {/* Message */}
                            <div className="relative">
                              <Textarea
                                id="message"
                                value={formState.message}
                                onChange={handleInputChange}
                                placeholder="Your Message"
                                required
                                className="min-h-[120px] border-primary/20 focus:border-primary resize-none bg-transparent"
                              />
                            </div>

                            {/* File Upload Component with label */}
                            <div className="space-y-2">
                              <label className="text-sm font-medium">
                                Attach Files <span className="text-muted-foreground">(Optional)</span>
                              </label>
                              <FileUpload 
                                onUploadComplete={handleFileUploadComplete}
                                maxFiles={3}
                                className="mt-1"
                              />
                              <p className="text-xs text-muted-foreground mt-1">
                                Upload your Drawings or images related to your project (max 3 files, 10MB each)
                              </p>
                            </div>

                            {/* Display attached files count if any */}
                            {formState.attachments.length > 0 && (
                              <div className="text-sm text-primary">
                                {formState.attachments.length} {formState.attachments.length === 1 ? 'file' : 'files'} attached
                              </div>
                            )}

                            {/* Submit Button */}
                            <Button 
                              type="submit" 
                              className="w-full h-12 sm:h-14 bg-primary text-white dark:bg-primary/30 hover:bg-primary/90 dark:hover:bg-primary/50 transition-all duration-300 text-base font-semibold border border-primary/50 shadow-md hover:shadow-primary/20 relative overflow-hidden group mt-2"
                              disabled={isSubmitting}
                            >
                              {isSubmitting ? (
                                <>
                                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                  Sending...
                                </>
                              ) : (
                                <>
                                  <Send className="mr-2 h-4 w-4" />
                                  Send Message
                                </>
                              )}
                              {/* Button glow effect */}
                              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 -translate-x-full group-hover:translate-x-full transition-all duration-1000 ease-out" />
                            </Button>
                          </form>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </section>
          </div>
          
          {/* Footer */}
          <SiteFooter />
        </div>
      </main>
    </div>
  );
}