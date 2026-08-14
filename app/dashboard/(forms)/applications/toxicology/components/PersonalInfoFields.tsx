// app/dashboard/(forms)/passport/components/PersonalInfoFields.tsx
'use client'

import { UseFormReturn } from 'react-hook-form'
import { Controller } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { PersonalInfo } from '@/lib/schemas/toxicology.schema'

interface PersonalInfoFieldsProps {
  form: UseFormReturn<PersonalInfo> // ✅ Use specific type instead of any
}

export function PersonalInfoFields({ form }: PersonalInfoFieldsProps) {
  const { control, formState: { errors } } = form

  return (
    <div className="space-y-6">
      {/* Name Fields */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Controller
          name="firstName"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                {...field}
                value={field.value ?? ''}
                placeholder="John"
                className={errors.firstName ? 'border-red-500' : ''}
              />
              {errors.firstName && (
                <p className="text-sm text-red-500">{errors.firstName.message}</p>
              )}
            </div>
          )}
        />

        <Controller
          name="middleName"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="middleName">Middle Name</Label>
              <Input 
                id="middleName"
                {...field} 
                value={field.value ?? ''} 
                placeholder="Kamilu" 
              />
              <p className="text-sm text-card-foreground/50">Optional</p>
            </div>
          )}
        />

        <Controller
          name="lastName"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                {...field}
                value={field.value ?? ''}
                placeholder="Mvanzu"
                className={errors.lastName ? 'border-red-500' : ''}
              />
              {errors.lastName && (
                <p className="text-sm text-red-500">{errors.lastName.message}</p>
              )}
            </div>
          )}
        />
      </div>

      

      {/* ID No. */}
      <Controller
        name="idNumber"
        control={control}
        render={({ field }) => (
          <div className="space-y-2">
            <Label htmlFor="idNumber">ID Number *</Label>
            <Input
              id="idNumber"
              {...field}
              value={field.value ?? ''}
              placeholder="XXXXXXXX"
              className={errors.idNumber ? 'border-red-500' : ''}
            />
            {errors.idNumber && (
              <p className="text-sm text-red-500">{errors.idNumber.message}</p>
            )}
          </div>
        )}
      />

      {/* Phone Number */}
      <Controller
        name="phone"
        control={control}
        render={({ field }) => (
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              placeholder="755501237"
              {...field}
              value={field.value ?? ''}
              className={errors.phone ? 'border-red-500' : ''}
            />
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone.message as string}</p>
            )}
            <p className="text-sm text-card-foreground/60">Format: XXXXXXXXX . Omit country code</p>
          </div>
        )}
      />

      {/* Address */}
      <div className="space-y-4">
        <Label className="text-base font-semibold">Address</Label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Controller
            name="address.town"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label htmlFor="address.town">Town *</Label>
                <Input
                  id="address.town"
                  {...field}
                  value={field.value ?? ''}
                  placeholder="Keroka"
                  className={errors.address?.town ? 'border-red-500' : ''}
                />
                {errors.address?.town && (
                  <p className="text-sm text-red-500">{errors.address.town.message}</p>
                )}
              </div>
            )}
          />

          <Controller
            name="address.constituency"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label htmlFor="address.constituency">Constituency *</Label>
                <Input
                  id="address.constituency"
                  {...field}
                  value={field.value ?? ''}
                  placeholder="Kitutu Masaba"
                  className={errors.address?.constituency ? 'border-red-500' : ''}
                />
                {errors.address?.constituency && (
                  <p className="text-sm text-red-500">{errors.address.constituency.message}</p>
                )}
              </div>
            )}
          />

          <Controller
            name="address.county"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label htmlFor="address.county">County *</Label>
                <Input
                  id="address.county"
                  {...field}
                  value={field.value ?? ''}
                  placeholder="Nyamira"
                  className={errors.address?.county ? 'border-red-500' : ''}
                />
                {errors.address?.county && (
                  <p className="text-sm text-red-500">{errors.address.county.message}</p>
                )}
              </div>
            )}
          />
        </div>
      </div>
    </div>
  )
}