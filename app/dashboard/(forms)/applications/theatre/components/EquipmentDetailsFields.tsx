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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { FullTheatreData } from '@/lib/schemas/theatre.schema'

interface EquipDetailsFieldsProps {
  form: UseFormReturn<FullTheatreData>
}


export function EquipmentDetailsFields({ form }: EquipDetailsFieldsProps) {
  const { control, watch, formState: { errors } } = form

  return (
    <div className="space-y-6">
      <Controller
        name="equipmentType"
        control={control}
        render={({ field }) => (
          <div className="space-y-3">
            <Label>Type of Equipment applying for *</Label>
            <RadioGroup
              onValueChange={field.onChange}
              value={field.value ?? ''}
              defaultValue={field.value}
              className="flex flex-col space-y-1"
            >
              <div className="flex items-start space-x-3 space-y-0">
                <RadioGroupItem value="Grand Piano" id="piano" />
                <div className="space-y-1 leading-none">
                  <Label htmlFor="piano" className="font-normal">
                    Grand Piano
                  </Label>
                </div>
              </div>
              <div className="flex items-start space-x-3 space-y-0">
                <RadioGroupItem value="Projector" id="projector" />
                <div className="space-y-1 leading-none">
                  <Label htmlFor="projector" className="font-normal">
                    Projector
                  </Label>
                </div>
              </div>
            </RadioGroup>
            {errors.equipmentType && (
              <p className="text-sm text-red-500">{errors.equipmentType.message as string}</p>
            )}
          </div>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Controller
          name="startDate"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date *</Label>
              <Input
                id="startDate"
                type="date"
                {...field}
                value={field.value ?? ''}
                className={errors.startDate ? 'border-red-500' : ''}
              />
              {errors.startDate && (
                <p className="text-sm text-red-500">{errors.startDate.message}</p>
              )}
            </div>
          )}
        />

        <Controller
          name="endDate"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="endDate">End Date *</Label>
              <Input
                id="endDate"
                type="date"
                {...field}
                value={field.value ?? ''}
                className={errors.endDate ? 'border-red-500' : ''}
              />
              {errors.endDate && (
                <p className="text-sm text-red-500">{errors.endDate.message}</p>
              )}
              <p className="text-sm text-card-foreground/50">Duration must NOT be more than 14 days</p>
            </div>
          )}
        />
      </div>
    </div>
  )
}