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
import { FullToxicologyData } from '@/lib/schemas/toxicology.schema'

interface sampleDetailsFieldsProps {
  form: UseFormReturn<FullToxicologyData>
}

const samples = ['', 'Blood', 'Urine', 'Gastric lavage', 'Stomach', 'Liver', 'Kidney', 'Injection site muscle', 'Muscle', 'Crop', 'Viterus humor', 'Bile']
const tests = ['', 'Clinical', 'Alcohol', 'Drugs']

export function SampleDetailsFields({ form }: sampleDetailsFieldsProps) {
  const { control, formState: { errors } } = form

  return (
    <div className="space-y-6">
      <Controller
          name="sample"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="sample">Sample Type *</Label>
              <Select 
                onValueChange={field.onChange} 
                value={field.value || ''}
              >
                <SelectTrigger id="sample">
                  <SelectValue placeholder="Select sample" 
                className={errors.sample ? 'border-red-500' : ''}
                  />
                </SelectTrigger>
                <SelectContent>
                    {samples.map((sample) => (
                      <SelectItem key={sample} value={sample}>
                        {sample}
                      </SelectItem>
                    ))}
                  </SelectContent>
              </Select>
              {errors.sample && (
                <p className="text-sm text-red-500">{errors.sample.message}</p>
              )}
            </div>
          )}
        />

        <Controller
          name="test"
          control={control}
          render={({ field }) => (
            <div className="space-y-2">
              <Label htmlFor="test">Test Type *</Label>
              <Select 
                onValueChange={field.onChange} 
                value={field.value || ''}
              >
                <SelectTrigger id="test">
                  <SelectValue placeholder="Select test" 
                className={errors.test ? 'border-red-500' : ''}
                  />
                </SelectTrigger>
                <SelectContent>
                    {tests.map((test) => (
                      <SelectItem key={test} value={test}>
                        {test}
                      </SelectItem>
                    ))}
                  </SelectContent>
              </Select>
              {errors.test && (
                <p className="text-sm text-red-500">{errors.test.message}</p>
              )}
            </div>
          )}
        />
    </div>
  )
}