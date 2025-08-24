const STORAGE_KEY = "blood_donors"

export const donorStorage = {
  // Get all donors from localStorage
  getAllDonors: () => {
    if (typeof window === "undefined") return []
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  },

  // Add a new donor
  addDonor: (donor) => {
    const donors = donorStorage.getAllDonors()

    // Check for duplicate email
    if (donors.some((d) => d.email === donor.email)) {
      return { success: false, message: "A donor with this email already exists" }
    }

    // Check for duplicate Aadhar number
    if (donors.some((d) => d.aadharNumber === donor.aadharNumber)) {
      return { success: false, message: "A donor with this Aadhar number already exists" }
    }

    const newDonor = {
      ...donor,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }

    donors.push(newDonor)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(donors))

    return { success: true, message: "Donor registered successfully", donor: newDonor }
  },

  // Filter donors based on criteria
  filterDonors: (filters) => {
    const donors = donorStorage.getAllDonors()

    return donors.filter((donor) => {
      if (filters.gender && donor.gender !== filters.gender) return false
      if (filters.city && donor.city.toLowerCase() !== filters.city.toLowerCase()) return false
      if (filters.bloodGroup && donor.bloodGroup !== filters.bloodGroup) return false
      return true
    })
  },

  // Get unique values for filters
  getFilterOptions: () => {
    const donors = donorStorage.getAllDonors()
    return {
      cities: [...new Set(donors.map((d) => d.city))].sort(),
      bloodGroups: [...new Set(donors.map((d) => d.bloodGroup))].sort(),
      genders: [...new Set(donors.map((d) => d.gender))].sort(),
    }
  },
}
