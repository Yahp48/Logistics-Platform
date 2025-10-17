import { Injectable } from '@nestjs/common';

export interface Location {
  lat: number;
  lng: number;
}

export interface Waypoint extends Location {
  altitude?: number;
}


@Injectable()
export class RouteService {
  async calculateRoute(dto: any) {
    const { pickup, delivery, droneId } = dto;

    const waypoints = this.generateWaypoints(pickup, delivery);
    const distance = this.calculateDistance(pickup, delivery);
    const estimatedTime = this.calculateTime(distance);
    const energyUsage = this.calculateEnergyUsage(distance);

    return {
      routeId: this.generateId(),
      waypoints,
      totalDistance: distance,
      estimatedTime,
      energyUsage,
      droneId,
    };
  }

  async optimizeMultiStop(dto: any) {
    const { stops, droneId } = dto;

    const optimizedOrder = this.nearestNeighbor(stops);
    const totalDistance = this.calculateTotalDistance(optimizedOrder);
    const estimatedTime = this.calculateTime(totalDistance);

    return {
      routeId: this.generateId(),
      optimizedStops: optimizedOrder,
      totalDistance,
      estimatedTime,
      droneId,
    };
  }

  async getRoute(id: string) {
    return {
      routeId: id,
      status: 'active',
      currentWaypoint: 0,
    };
  }

  private generateWaypoints(start: Location, end: Location): Waypoint[] {
    const waypoints: Waypoint[] = [];
    const steps = 10;

    for (let i = 0; i <= steps; i++) {
      const progress = i / steps;
      waypoints.push({
        lat: start.lat + (end.lat - start.lat) * progress,
        lng: start.lng + (end.lng - start.lng) * progress,
        altitude: 50 + Math.sin(progress * Math.PI) * 30,
      });
    }

    return waypoints;
  }

  private calculateDistance(start: Location, end: Location): number {
    const R = 6371;
    const dLat = this.toRad(end.lat - start.lat);
    const dLng = this.toRad(end.lng - start.lng);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(start.lat)) *
        Math.cos(this.toRad(end.lat)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private calculateTime(distance: number): number {
    const avgSpeed = 40;
    return (distance / avgSpeed) * 60;
  }

  private calculateEnergyUsage(distance: number): number {
    return distance * 50;
  }

  private nearestNeighbor(stops: Location[]): Location[] {
    if (stops.length <= 1) return stops;

    const visited = new Set<number>();
    const result: Location[] = [];
    let current = 0;

    result.push(stops[current]);
    visited.add(current);

    while (visited.size < stops.length) {
      let nearest = -1;
      let minDistance = Infinity;

      for (let i = 0; i < stops.length; i++) {
        if (!visited.has(i)) {
          const dist = this.calculateDistance(stops[current], stops[i]);
          if (dist < minDistance) {
            minDistance = dist;
            nearest = i;
          }
        }
      }

      if (nearest !== -1) {
        result.push(stops[nearest]);
        visited.add(nearest);
        current = nearest;
      }
    }

    return result;
  }

  private calculateTotalDistance(stops: Location[]): number {
    let total = 0;
    for (let i = 0; i < stops.length - 1; i++) {
      total += this.calculateDistance(stops[i], stops[i + 1]);
    }
    return total;
  }

  private toRad(deg: number): number {
    return deg * (Math.PI / 180);
  }

  private generateId(): string {
    return `route_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}