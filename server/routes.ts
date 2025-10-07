import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

// Mock data for Hong Kong dog parks
// TODO: Replace with real LCSD API when endpoint is available
const MOCK_PARKS = [
  {
    id: 'park-1',
    name: 'Belcher Bay Park',
    address: 'Victoria Road, Kennedy Town, Hong Kong Island',
    district: 'Central and Western',
    latitude: 22.2850,
    longitude: 114.1350,
    facilities: ['Dog Exercise Area', 'Seating Area', 'Water Fountain', 'Waste Disposal'],
  },
  {
    id: 'park-2',
    name: 'Sun Yat Sen Memorial Park',
    address: 'Eastern Street, Sheung Wan, Hong Kong Island',
    district: 'Central and Western',
    latitude: 22.2875,
    longitude: 114.1450,
    facilities: ['Dog Exercise Area', 'Walking Paths', 'Playground', 'Landscaped Gardens'],
  },
  {
    id: 'park-3',
    name: 'Victoria Park',
    address: 'Hing Fat Street, Causeway Bay, Hong Kong Island',
    district: 'Central and Western',
    latitude: 22.2820,
    longitude: 114.1920,
    facilities: ['Dog Exercise Area', 'Jogging Track', 'Sports Facilities', 'Seating Area'],
  },
  {
    id: 'park-4',
    name: 'Blake Garden',
    address: 'Blake Garden Drive, Mid-Levels, Hong Kong Island',
    district: 'Central and Western',
    latitude: 22.2790,
    longitude: 114.1580,
    facilities: ['Dog Exercise Area', 'Shaded Seating', 'Walking Paths'],
  },
  {
    id: 'park-5',
    name: 'Sai Kung Waterfront Park',
    address: 'Sai Kung Waterfront, Sai Kung, New Territories',
    district: 'Sai Kung',
    latitude: 22.3817,
    longitude: 114.2742,
    facilities: ['Dog Exercise Area', 'Waterfront Promenade', 'Seating Area', 'Scenic Views'],
  },
  {
    id: 'park-6',
    name: 'Tai Mong Tsai Recreation Ground',
    address: 'Tai Mong Tsai Road, Sai Kung, New Territories',
    district: 'Sai Kung',
    latitude: 22.4100,
    longitude: 114.2950,
    facilities: ['Dog Exercise Area', 'Sports Facilities', 'Playground', 'Parking'],
  },
  {
    id: 'park-7',
    name: 'Pak Sha Wan Park',
    address: 'Pak Sha Wan, Sai Kung, New Territories',
    district: 'Sai Kung',
    latitude: 22.3650,
    longitude: 114.2850,
    facilities: ['Dog Exercise Area', 'Beach Access', 'Picnic Area', 'Walking Trails'],
  },
  {
    id: 'park-8',
    name: 'Hebe Haven Waterfront',
    address: 'Pak Sha Wan, Sai Kung, New Territories',
    district: 'Sai Kung',
    latitude: 22.3580,
    longitude: 114.2720,
    facilities: ['Dog Exercise Area', 'Waterfront Views', 'Seating', 'Marina Access'],
  },
];

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all dog parks
  app.get("/api/parks", async (req, res) => {
    try {
      // Return mock data
      // TODO: Fetch from real LCSD API when available
      res.json(MOCK_PARKS);
    } catch (error) {
      console.error('Error fetching parks:', error);
      res.status(500).json({ 
        error: 'Failed to fetch park data',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
