import { findValidTable } from "@/data/tables";
import type { CustomerDetails } from "@/types/order";

export interface ValidationErrors {
  name?: string;
  mobile?: string;
  orderType?: string;
  tableId?: string;
  specialInstructions?: string;
}

/**
 * Normalizes a 10-digit Indian mobile number by removing spaces, dashes,
 * leading +91 or 0.
 */
export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function validateCustomerDetails(details: CustomerDetails): ValidationErrors {
  const errors: ValidationErrors = {};

  const trimmedName = details.name.trim();
  if (!trimmedName) {
    errors.name = "Please enter your name.";
  } else if (trimmedName.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (trimmedName.length > 60) {
    errors.name = "Name cannot exceed 60 characters.";
  }

  const normalizedMobile = normalizeIndianMobile(details.mobile);
  if (!normalizedMobile) {
    errors.mobile = "Please enter your 10-digit mobile number.";
  } else if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
    errors.mobile = "Enter a valid 10-digit Indian mobile number.";
  }

  if (details.orderType !== "dine-in" && details.orderType !== "takeaway") {
    errors.orderType = "Please choose Dine-in or Takeaway.";
  }

  if (details.orderType === "dine-in") {
    const validTable = findValidTable(details.tableId);
    if (!validTable) {
      errors.tableId = "Please select a valid Roof Pi table number.";
    }
  }

  if (
    details.specialInstructions &&
    details.specialInstructions.trim().length > 200
  ) {
    errors.specialInstructions =
      "Special instructions cannot exceed 200 characters.";
  }

  return errors;
}
