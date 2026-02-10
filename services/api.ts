
import { ContactFormData } from '../types';

/**
 * Service to handle backend interactions.
 * In a real-world scenario, this would call your Express API.
 */
export const apiService = {
  /**
   * Submits contact form data to the backend.
   */
  async submitContactForm(data: ContactFormData): Promise<{ success: boolean; message: string }> {
    // Simulated API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      // In production, you would use:
      // const response = await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(data),
      // });
      // return await response.json();

      console.log('Sending message to backend:', data);
      
      // We'll simulate a success response
      return {
        success: true,
        message: 'Your message has been received! I will get back to you soon.',
      };
    } catch (error) {
      return {
        success: false,
        message: 'Something went wrong. Please try again later.',
      };
    }
  },
};
