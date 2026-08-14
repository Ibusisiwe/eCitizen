import { Button } from "@/components/ui/auth/button"
import Link from 'next/link'
import {
  Field,
  FieldGroup,
  FieldSeparator,
} from "@/components/ui/auth/field"

export function IndexLead() {
  return (
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Welcome</h1>
        </div>
        <Field>
          <Link href="/auth/login">
            <Button className="w-full">Log in</Button>
          </Link>
        </Field>
        <FieldSeparator>Don't have an account?</FieldSeparator>
        <Field>
          <Link href="/auth/signup">
            <Button variant="outline" className="w-full">
              Sign up
            </Button>
          </Link>
        </Field>
      </FieldGroup>
  )
}
