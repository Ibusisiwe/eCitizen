// app/(forms)/passport/components/PassportDetailsFields.tsx
"use client"

import { Controller , UseFormReturn } from "react-hook-form"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { FullPassportData } from "@/lib/schemas/passport.schema"

interface PassportDetailsFieldsProps {
  form: UseFormReturn<FullPassportData>
}

export function PassportDetailsFields({ form }: PassportDetailsFieldsProps) {
  const {
    control,
    watch,
    formState: { errors },
  } = form

  const hasPreviousPassport = watch("hasPreviousPassport")
  const hasTravelPlans = watch("travelPlans.hasPlannedTravel")

  // Helper function to safely get nested errors
  const getNestedError = (errorObj: any, path: string) => {
    return path.split(".").reduce((obj, key) => obj?.[key], errorObj)
  }

  return (
    <div className="space-y-6">
      {/* Passport Type - Radio Group */}
      <Controller
        name="passportType"
        control={control}
        render={({ field }) => (
          <div className="space-y-3">
            <Label>Passport Type *</Label>
            <RadioGroup
              onValueChange={field.onChange}
              value={field.value ?? ""}
              defaultValue={field.value}
              className="flex flex-col space-y-1"
            >
              <div className="flex items-start space-y-0 space-x-3">
                <RadioGroupItem value="new" id="new" />
                <div className="space-y-1 leading-none">
                  <Label htmlFor="new" className="font-normal">
                    New Passport
                    <span className="text-card-foreground/50 block text-sm font-normal">First-time applicant</span>
                  </Label>
                </div>
              </div>
              <div className="flex items-start space-y-0 space-x-3">
                <RadioGroupItem value="renewal" id="renewal" />
                <div className="space-y-1 leading-none">
                  <Label htmlFor="renewal" className="font-normal">
                    Renewal
                    <span className="text-card-foreground/50 block text-sm font-normal">
                      Your previous passport was issued within the last 15 years
                    </span>
                  </Label>
                </div>
              </div>
              <div className="flex items-start space-y-0 space-x-3">
                <RadioGroupItem value="replacement" id="replacement" />
                <div className="space-y-1 leading-none">
                  <Label htmlFor="replacement" className="font-normal">
                    Replacement
                    <span className="text-card-foreground/50 block text-sm font-normal">
                      Lost, stolen, or damaged passport
                    </span>
                  </Label>
                </div>
              </div>
            </RadioGroup>
            {errors.passportType && <p className="text-sm text-red-500">{errors.passportType.message as string}</p>}
          </div>
        )}
      />

      {/* Previous Passport */}
      <div className="space-y-4">
        <Controller
          name="hasPreviousPassport"
          control={control}
          render={({ field }) => (
            <div className="flex items-start space-y-0 space-x-3">
              <Checkbox id="hasPreviousPassport" checked={field.value ?? ""} onCheckedChange={field.onChange} />
              <div className="space-y-1 leading-none">
                <Label htmlFor="hasPreviousPassport" className="font-normal">
                  Do you have a previous passport?
                </Label>
                <p className="text-card-foreground/50 text-sm">Check this if you have had a Kenyan passport before</p>
              </div>
            </div>
          )}
        />

        {hasPreviousPassport && (
          <Controller
            name="previousPassportNumber"
            control={control}
            render={({ field }) => (
              <div className="space-y-2 pl-6">
                <Label htmlFor="previousPassportNumber">Previous Passport Number *</Label>
                <Input
                  id="previousPassportNumber"
                  placeholder="123456789"
                  {...field}
                  value={field.value ?? ""}
                  className={errors.previousPassportNumber ? "border-red-500" : ""}
                />
                {errors.previousPassportNumber && (
                  <p className="text-sm text-red-500">{errors.previousPassportNumber.message as string}</p>
                )}
                <p className="text-card-foreground/50 text-sm">
                  Enter the passport number from your most recent passport
                </p>
              </div>
            )}
          />
        )}
      </div>

      {/* Travel Plans */}
      <div className="space-y-4 border-t pt-4">
        <h3 className="font-medium">Travel Plans</h3>

        <Controller
          name="travelPlans.hasPlannedTravel"
          control={control}
          render={({ field }) => (
            <div className="flex items-start space-y-0 space-x-3">
              <Checkbox id="hasPlannedTravel" checked={field.value ?? ""} onCheckedChange={field.onChange} />
              <div className="space-y-1 leading-none">
                <Label htmlFor="hasPlannedTravel" className="font-normal">
                  Do you have planned international travel?
                </Label>
                <p className="text-card-foreground/50 text-sm">This helps us prioritize processing if needed</p>
              </div>
            </div>
          )}
        />

        {hasTravelPlans && (
          <div className="border-card-foreground/20 space-y-4 border-l-2 pl-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Controller
                name="travelPlans.travelDate"
                control={control}
                render={({ field }) => (
                  <div className="space-y-2">
                    <Label htmlFor="travelPlans.travelDate">Planned Travel Date</Label>
                    <Input
                      id="travelPlans.travelDate"
                      type="date"
                      {...field}
                      value={field.value ?? ""}
                      className={errors.travelPlans?.travelDate ? "border-red-500" : ""}
                    />
                    {errors.travelPlans?.travelDate && (
                      <p className="text-sm text-red-500">{errors.travelPlans.travelDate.message as string}</p>
                    )}
                    <p className="text-card-foreground/50 text-sm">Must be at least 4 weeks from today</p>
                  </div>
                )}
              />

              <Controller
                name="travelPlans.destination"
                control={control}
                render={({ field }) => (
                  <div className="space-y-2">
                    <Label htmlFor="travelPlans.destination">Destination Country</Label>
                    <Input
                      id="travelPlans.destination"
                      placeholder="Cuba"
                      {...field}
                      value={field.value ?? ""}
                      className={errors.travelPlans?.destination ? "border-red-500" : ""}
                    />
                    {errors.travelPlans?.destination && (
                      <p className="text-sm text-red-500">{errors.travelPlans.destination.message as string}</p>
                    )}
                  </div>
                )}
              />
            </div>
          </div>
        )}
      </div>

      {/* Emergency Contact */}
      <div className="space-y-4 border-t pt-4">
        <h3 className="font-medium">Emergency Contact</h3>
        <p className="text-card-foreground/50 text-sm">Please provide a next of kin</p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Controller
            name="emergencyContact.name"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label htmlFor="emergencyContact.name">Full Name *</Label>
                <Input
                  id="emergencyContact.name"
                  placeholder="Jane Wambui"
                  {...field}
                  value={field.value ?? ""}
                  className={errors.emergencyContact?.name ? "border-red-500" : ""}
                />
                {errors.emergencyContact?.name && (
                  <p className="text-sm text-red-500">{errors.emergencyContact.name.message as string}</p>
                )}
              </div>
            )}
          />

          <Controller
            name="emergencyContact.relationship"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label htmlFor="emergencyContact.relationship">Relationship *</Label>
                <Input
                  id="emergencyContact.relationship"
                  placeholder="Spouse"
                  {...field}
                  value={field.value ?? ""}
                  className={errors.emergencyContact?.relationship ? "border-red-500" : ""}
                />
                {errors.emergencyContact?.relationship && (
                  <p className="text-sm text-red-500">{errors.emergencyContact.relationship.message as string}</p>
                )}
              </div>
            )}
          />
        </div>

        <Controller
          name="emergencyContact.phone"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="emergencyContact.phone">Emergency Contact Phone Number *</Label>
              <Input
                id="emergencyContact.phone"
                placeholder="755501237"
                {...field}
                value={field.value ?? ""}
                className={errors.emergencyContact?.phone ? "border-red-500" : ""}
              />
              {errors.emergencyContact?.phone && (
                <p className="text-sm text-red-500">{errors.emergencyContact.phone.message as string}</p>
              )}
              <p className="text-card-foreground/50 text-sm">Format: XXXXXXXXX . Omit country code</p>
            </div>
          )}
        />
      </div>
    </div>
  )
}
