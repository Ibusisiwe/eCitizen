// app/(forms)/passport/components/ContactDetailsFields.tsx
'use client'

import { UseFormReturn } from 'react-hook-form'
import { Controller } from 'react-hook-form'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FullPassportData } from '@/lib/schemas/passport.schema'

interface ContactDetailsFieldsProps {
  form: UseFormReturn<FullPassportData>
}

const US_STATES = ['AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY']

export function ContactDetailsFields({ form }: ContactDetailsFieldsProps) {
  const { control, watch, formState: { errors } } = form
  const watchMailingSame = watch('mailingAddressSame')

  return (
    <div className="space-y-6">
      {/* Email and Confirm Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="john.kamilu@example.com"
                {...field}
                value={field.value ?? ''}
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message as string}</p>
              )}
              <p className="text-sm text-card-foreground/50">
                We'll send confirmation and updates to this email
              </p>
            </div>
          )}
        />

        <Controller
          name="confirmEmail"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="confirmEmail">Confirm Email Address *</Label>
              <Input
                id="confirmEmail"
                type="email"
                placeholder="john.kamilu@example.com"
                {...field}
                value={field.value ?? ''}
                className={errors.confirmEmail ? 'border-red-500' : ''}
              />
              {errors.confirmEmail && (
                <p className="text-sm text-red-500">{errors.confirmEmail.message as string}</p>
              )}
            </div>
          )}
        />
      </div>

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

      {/* Physical Address */}
      <div className="space-y-4">
        <h3 className="font-medium">Physical Address</h3>
        <div className="space-y-4">
          <Controller
            name="address.street"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label htmlFor="address.street">Street Address *</Label>
                <Input
                  id="address.street"
                  placeholder="123 Main Street"
                  {...field}
                  value={field.value ?? ''}
                  className={errors.address?.street ? 'border-red-500' : ''}
                />
                {errors.address?.street && (
                  <p className="text-sm text-red-500">{errors.address.street.message as string}</p>
                )}
              </div>
            )}
          />

          <Controller
            name="address.aptUnit"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label htmlFor="address.aptUnit">Apt, Suite, Unit</Label>
                <Input
                  id="address.aptUnit"
                  placeholder="Apt 4B"
                  {...field}
                  value={field.value ?? ''}
                />
                <p className="text-sm text-card-foreground/50">Optional</p>
              </div>
            )}
          />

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

      {/* Mailing Address */}
      <div className="space-y-4">
        <Controller
          name="mailingAddressSame"
          control={control}
          render={({ field }) => (
            <div className="flex items-start space-x-3 space-y-0">
              <Checkbox
                id="mailingAddressSame"
                checked={field.value ?? ''}
                onCheckedChange={field.onChange}
              />
              <div className="space-y-1 leading-none">
                <Label htmlFor="mailingAddressSame" className="font-normal">
                  Mailing address is the same as physical address
                </Label>
                <p className="text-sm text-card-foreground/50">
                  Check this box if your mailing address is the same as your physical address
                </p>
              </div>
            </div>
          )}
        />

        {!watchMailingSame && (
          <div className="space-y-4 pl-6 border-l-2 border-card-foreground/20">
            <h4 className="font-medium text-sm">Mailing Address</h4>
            
            <Controller
              name="mailingAddress.street"
              control={control}
              render={({ field }) => (
                <div className="space-y-2">
                  <Label htmlFor="mailingAddress.street">Street Address *</Label>
                  <Input
                    id="mailingAddress.street"
                    placeholder="456 Oak Avenue"
                    {...field}
                    value={field.value ?? ''}
                    className={errors.mailingAddress?.street ? 'border-red-500' : ''}
                  />
                  {errors.mailingAddress?.street && (
                    <p className="text-sm text-red-500">{errors.mailingAddress.street.message as string}</p>
                  )}
                </div>
              )}
            />

            <Controller
              name="mailingAddress.aptUnit"
              control={control}
              render={({ field }) => (
                <div className="space-y-2">
                  <Label htmlFor="mailingAddress.aptUnit">Apt, Suite, Unit</Label>
                  <Input
                    id="mailingAddress.aptUnit"
                    placeholder="Suite 200"
                    {...field}
                    value={field.value ?? ''}
                  />
                  <p className="text-sm text-card-foreground/50">Optional</p>
                </div>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Controller
            name="mailingAddress.town"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label htmlFor="mailingAddress.town">Town *</Label>
                <Input
                  id="mailingAddress.town"
                  {...field}
                  value={field.value ?? ''}
                  placeholder="Keroka"
                  className={errors.mailingAddress?.town ? 'border-red-500' : ''}
                />
                {errors.mailingAddress?.town && (
                  <p className="text-sm text-red-500">{errors.mailingAddress.town.message}</p>
                )}
              </div>
            )}
          />

              <Controller
            name="mailingAddress.constituency"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label htmlFor="mailingAddress.constituency">Constituency *</Label>
                <Input
                  id="mailingAddress.constituency"
                  {...field}
                  value={field.value ?? ''}
                  placeholder="Kitutu Masaba"
                  className={errors.mailingAddress?.constituency ? 'border-red-500' : ''}
                />
                {errors.mailingAddress?.constituency && (
                  <p className="text-sm text-red-500">{errors.mailingAddress.constituency.message}</p>
                )}
              </div>
            )}
          />

              <Controller
            name="mailingAddress.county"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label htmlFor="mailingAddress.county">County *</Label>
                <Input
                  id="mailingAddress.county"
                  {...field}
                  value={field.value ?? ''}
                  placeholder="Nyamira"
                  className={errors.mailingAddress?.county ? 'border-red-500' : ''}
                />
                {errors.mailingAddress?.county && (
                  <p className="text-sm text-red-500">{errors.mailingAddress.county.message}</p>
                )}
              </div>
            )}
          />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}