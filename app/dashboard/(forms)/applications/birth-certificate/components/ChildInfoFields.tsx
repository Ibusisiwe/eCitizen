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
import { ChildInfo } from '@/lib/schemas/birth.certificate.schema'

interface ChildInfoFieldsProps {
  form: UseFormReturn<ChildInfo> // ✅ Use specific type instead of any
}

export function ChildInfoFields({ form }: ChildInfoFieldsProps) {
  const { control, formState: { errors } } = form

  return (
    <div className="space-y-6">
      {/* Name Fields */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Controller
          name="firstNameChild"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                {...field}
                value={field.value ?? ''}
                placeholder="John"
                className={errors.firstNameChild ? 'border-red-500' : ''}
              />
              {errors.firstNameChild && (
                <p className="text-sm text-red-500">{errors.firstNameChild.message}</p>
              )}
            </div>
          )}
        />

        <Controller
          name="middleNameChild"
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
          name="lastNameChild"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                {...field}
                value={field.value ?? ''}
                placeholder="Mvanzu"
                className={errors.lastNameChild ? 'border-red-500' : ''}
              />
              {errors.lastNameChild && (
                <p className="text-sm text-red-500">{errors.lastNameChild.message}</p>
              )}
            </div>
          )}
        />
      </div>

      {/* Gender*/}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Controller
          name="genderChild"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="genderChild">Gender *</Label>
              <Select 
                onValueChange={field.onChange} 
                value={field.value || ''}
              >
                <SelectTrigger id="genderChild">
                  <SelectValue placeholder="Select gender" 
                className={errors.genderChild ? 'border-red-500' : ''}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">None</SelectItem>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                </SelectContent>
              </Select>
              {errors.genderChild && (
                <p className="text-sm text-red-500">{errors.genderChild.message}</p>
              )}
            </div>
          )}
        />

        <Controller
          name="dateOfBirthChild"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth *</Label>
              <Input
                id="dateOfBirth"
                type="date"
                {...field}
                value={field.value ?? ''}
                className={errors.dateOfBirthChild ? 'border-red-500' : ''}
              />
              {errors.dateOfBirthChild && (
                <p className="text-sm text-red-500">{errors.dateOfBirthChild.message}</p>
              )}
            </div>
          )}
        />
      </div>

      {/* SSN */}
      <Controller
        name="notificationNumber"
        control={control}
        render={({ field }) => (
          <div className="space-y-2">
            <Label htmlFor="idNumber">Entry / Notification Number *</Label>
            <Input
              id="idNumber"
              {...field}
              value={field.value ?? ''}
              placeholder="XXXXXXXX"
              className={errors.notificationNumber ? 'border-red-500' : ''}
            />
            {errors.notificationNumber && (
              <p className="text-sm text-red-500">{errors.notificationNumber.message}</p>
            )}
          </div>
        )}
      />

      {/* Place of Birth */}
      <div className="space-y-4">
        <Label className="text-base font-semibold">Place of Birth</Label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Controller
            name="placeOfBirth.town"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label htmlFor="placeOfBirth.town">Town *</Label>
                <Input
                  id="placeOfBirth.town"
                  {...field}
                  value={field.value ?? ''}
                  placeholder="Keroka"
                  className={errors.placeOfBirth?.town ? 'border-red-500' : ''}
                />
                {errors.placeOfBirth?.town && (
                  <p className="text-sm text-red-500">{errors.placeOfBirth.town.message}</p>
                )}
              </div>
            )}
          />

          <Controller
            name="placeOfBirth.constituency"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label htmlFor="placeOfBirth.constituency">Constituency *</Label>
                <Input
                  id="placeOfBirth.constituency"
                  {...field}
                  value={field.value ?? ''}
                  placeholder="Kitutu Masaba"
                  className={errors.placeOfBirth?.constituency ? 'border-red-500' : ''}
                />
                {errors.placeOfBirth?.constituency && (
                  <p className="text-sm text-red-500">{errors.placeOfBirth.constituency.message}</p>
                )}
              </div>
            )}
          />

          <Controller
            name="placeOfBirth.county"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label htmlFor="placeOfBirth.county">County *</Label>
                <Input
                  id="placeOfBirth.county"
                  {...field}
                  value={field.value ?? ''}
                  placeholder="Nyamira"
                  className={errors.placeOfBirth?.county ? 'border-red-500' : ''}
                />
                {errors.placeOfBirth?.county && (
                  <p className="text-sm text-red-500">{errors.placeOfBirth.county.message}</p>
                )}
              </div>
            )}
          />
        </div>
      </div>
    </div>
  )
}