import {
  vehicles,
  properties,
  requests137,
  reservations,
  permitRequests,
  transparency,
} from '../../data/demoData.js'
import { getLocalCitizenRequests } from './citizenSession.js'

export const allCitizenBills = [
  ...vehicles.flatMap((vehicle) => vehicle.bills.map((bill) => ({
    ...bill,
    kind: 'car',
    kindLabel: 'عوارض خودرو',
    reference: vehicle.plate,
    detail: `${vehicle.type} · مدل ${vehicle.model}`,
    amount: bill.principal + bill.penalty + bill.serviceFee,
    to: '/citizen/bills/car',
  }))),
  ...properties.flatMap((property) => property.bills.map((bill) => ({
    ...bill,
    kind: 'property',
    kindLabel: 'عوارض ملک',
    reference: property.renewalCode,
    detail: property.address,
    amount: bill.principal + bill.penalty + bill.serviceFee,
    to: '/citizen/bills/property',
  }))),
]

export const unpaidCitizenBills = allCitizenBills.filter((bill) => bill.status !== 'پرداخت شده')
export const overdueCitizenBills = allCitizenBills.filter((bill) => bill.status === 'سررسید شده')

export function getMyRequests137() {
  const localRequests = getLocalCitizenRequests()
  const codes = new Set(localRequests.map((request) => request.code))
  return [
    ...localRequests,
    ...requests137.filter((request) => !codes.has(request.code)),
  ]
}

export function buildCitizenActivities() {
  return [
    ...getMyRequests137().map((request) => ({
      id: `request-${request.code}`,
      type: 'سامانه ۱۳۷',
      icon: 'bell',
      title: request.subject,
      meta: `${request.code} · ${request.date}`,
      status: request.status,
      to: `/citizen/requests/${encodeURIComponent(request.code)}`,
    })),
    ...unpaidCitizenBills.map((bill) => ({
      id: `bill-${bill.id}`,
      type: bill.kindLabel,
      icon: bill.kind === 'car' ? 'car' : 'receipt',
      title: `${bill.title} · ${bill.reference}`,
      meta: `سررسید ${bill.due}`,
      status: bill.status,
      to: bill.to,
    })),
    ...permitRequests.map((request) => ({
      id: `permit-${request.code}`,
      type: 'شهرسازی و پروانه',
      icon: 'building',
      title: `${request.type} · ${request.address}`,
      meta: `${request.code} · ${request.date}`,
      status: request.status,
      to: '/citizen/permits',
    })),
    ...reservations.map((reservation) => ({
      id: `banner-${reservation.code}`,
      type: 'رزرو بنر',
      icon: 'image',
      title: `${reservation.type} · ${reservation.location}`,
      meta: `${reservation.code} · ${reservation.period}`,
      status: reservation.status,
      to: '/citizen/banners#my-reservations',
    })),
    ...transparency.requests.slice(0, 2).map((request) => ({
      id: `transparency-${request.id}`,
      type: 'شفافیت',
      icon: 'eye',
      title: request.title,
      meta: `${request.id} · ${request.date}`,
      status: request.status,
      to: '/transparency',
    })),
  ]
}

export const citizenSummary = {
  unpaidBills: unpaidCitizenBills.length,
  unpaidTotal: unpaidCitizenBills.reduce((sum, bill) => sum + bill.amount, 0),
  overdueBills: overdueCitizenBills.length,
  activeRequests: getMyRequests137().filter((request) => request.status !== 'پاسخ داده شد').length,
  permits: permitRequests.length,
  activePermits: permitRequests.filter((request) => request.status !== 'صادر شده').length,
  reservations: reservations.length,
}
