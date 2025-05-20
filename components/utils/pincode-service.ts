
/**
 * Pincode Service - For Indian postal code lookups
 * 
 * Mock implementation with data for common Indian pincode areas
 */

interface PincodeLocation {
  city: string;
  state: string;
  district?: string;
  division?: string;
}

// Mock database of Indian pincodes
// This would typically come from an API but we're using a local cache for demonstration
const PINCODE_DB: Record<string, PincodeLocation> = {
  // Delhi region
  "110001": { city: "New Delhi", state: "Delhi", district: "Central Delhi" },
  "110020": { city: "New Delhi", state: "Delhi", district: "South Delhi" },
  "110092": { city: "Delhi", state: "Delhi", district: "East Delhi" },
  
  // Mumbai region
  "400001": { city: "Mumbai", state: "Maharashtra", district: "Mumbai City" },
  "400050": { city: "Mumbai", state: "Maharashtra", district: "Mumbai Suburban" },
  "400076": { city: "Mumbai", state: "Maharashtra", district: "Thane" },
  
  // Bangalore region
  "560001": { city: "Bangalore", state: "Karnataka", district: "Bangalore Urban" },
  "560040": { city: "Bangalore", state: "Karnataka", district: "Bangalore Rural" },
  "560100": { city: "Bangalore", state: "Karnataka", district: "Bangalore North" },
  
  // Chennai region
  "600001": { city: "Chennai", state: "Tamil Nadu", district: "Chennai" },
  "600020": { city: "Chennai", state: "Tamil Nadu", district: "Chennai" },
  "600100": { city: "Chennai", state: "Tamil Nadu", district: "Tiruvallur" },
  
  // Kolkata region
  "700001": { city: "Kolkata", state: "West Bengal", district: "Kolkata" },
  "700020": { city: "Kolkata", state: "West Bengal", district: "North 24 Parganas" },
  "700100": { city: "Kolkata", state: "West Bengal", district: "South 24 Parganas" },
  
  // Hyderabad region
  "500001": { city: "Hyderabad", state: "Telangana", district: "Hyderabad" },
  "500020": { city: "Hyderabad", state: "Telangana", district: "Rangareddy" },
  "500100": { city: "Hyderabad", state: "Telangana", district: "Medchal" },
  
  // Pune region
  "411001": { city: "Pune", state: "Maharashtra", district: "Pune" },
  "411020": { city: "Pune", state: "Maharashtra", district: "Pune Rural" },
  "411100": { city: "Pimpri-Chinchwad", state: "Maharashtra", district: "Pune" },
  
  // Ahmedabad region
  "380001": { city: "Ahmedabad", state: "Gujarat", district: "Ahmedabad" },
  "380020": { city: "Ahmedabad", state: "Gujarat", district: "Ahmedabad" },
  "380100": { city: "Ahmedabad", state: "Gujarat", district: "Gandhinagar" },
  
  // Jaipur region
  "302001": { city: "Jaipur", state: "Rajasthan", district: "Jaipur" },
  "302020": { city: "Jaipur", state: "Rajasthan", district: "Jaipur Rural" },
  "302100": { city: "Jaipur", state: "Rajasthan", district: "Dausa" },
  
  // Lucknow region
  "226001": { city: "Lucknow", state: "Uttar Pradesh", district: "Lucknow" },
  "226020": { city: "Lucknow", state: "Uttar Pradesh", district: "Lucknow" },
  "226100": { city: "Lucknow", state: "Uttar Pradesh", district: "Barabanki" },
};

/**
 * Lookup a pincode to get location information
 * @param pincode - 6-digit Indian postal code
 * @returns Promise with location data or null if not found
 */
export async function lookupPincode(pincode: string): Promise<PincodeLocation | null> {
  // Validate pincode format - must be 6 digits
  if (!/^\d{6}$/.test(pincode)) {
    return null;
  }
  
  // Simulate API delay
  return new Promise((resolve) => {
    setTimeout(() => {
      const result = PINCODE_DB[pincode] || null;
      resolve(result);
    }, 600); // 600ms delay to simulate network request
  });
}

/**
 * Validate if a pincode exists in our database
 * @param pincode - 6-digit Indian postal code
 * @returns Promise<boolean> indicating if the pincode is valid
 */
export async function isPincodeValid(pincode: string): Promise<boolean> {
  if (!/^\d{6}$/.test(pincode)) {
    return false;
  }
  
  const result = await lookupPincode(pincode);
  return result !== null;
}

/**
 * Get a list of all available pincodes (for testing)
 * @returns Array of all pincodes in the database
 */
export function getAvailablePincodes(): string[] {
  return Object.keys(PINCODE_DB);
}
