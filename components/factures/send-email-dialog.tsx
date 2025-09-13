"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Mail, Send } from "lucide-react"

interface SendEmailDialogProps {
  invoice: {
    id: string
    number: string
    client: {
      name: string
      email: string
    }
    totalAmount: number
  }
  onEmailSent: () => void
  trigger?: React.ReactNode
}

export function SendEmailDialog({ invoice, onEmailSent, trigger }: SendEmailDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [emailData, setEmailData] = useState({
    to: invoice.client.email,
    cc: "",
    bcc: "",
    customMessage: "",
    includePaymentLink: true,
    includePdf: true
  })

  const handleSend = async () => {
    setIsLoading(true)
    
    try {
      const response = await fetch('/api/email/send-invoice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          invoiceId: invoice.id,
          clientEmail: emailData.to,
          cc: emailData.cc ? emailData.cc.split(',').map(email => email.trim()) : [],
          bcc: emailData.bcc ? emailData.bcc.split(',').map(email => email.trim()) : [],
          customMessage: emailData.customMessage,
          includePaymentLink: emailData.includePaymentLink,
          includePdf: emailData.includePdf
        })
      })

      const result = await response.json()

      if (response.ok) {
        onEmailSent()
        setIsOpen(false)
        // Réinitialiser le formulaire
        setEmailData({
          to: invoice.client.email,
          cc: "",
          bcc: "",
          customMessage: "",
          includePaymentLink: true,
          includePdf: true
        })
      } else {
        console.error('Erreur lors de l\'envoi:', result.error)
        // Ici vous pourriez afficher une notification d'erreur
      }
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error)
      // Ici vous pourriez afficher une notification d'erreur
    } finally {
      setIsLoading(false)
    }
  }

  const defaultTrigger = (
    <Button variant="outline">
      <Mail className="mr-2 h-4 w-4" />
      Envoyer par email
    </Button>
  )

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || defaultTrigger}
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Envoyer la facture par email</DialogTitle>
          <DialogDescription>
            Envoyez la facture {invoice.number} à {invoice.client.name}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Destinataire *</Label>
              <Input
                type="email"
                value={emailData.to}
                onChange={(e) => setEmailData(prev => ({...prev, to: e.target.value}))}
                placeholder="client@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label>CC (copie)</Label>
              <Input
                type="email"
                value={emailData.cc}
                onChange={(e) => setEmailData(prev => ({...prev, cc: e.target.value}))}
                placeholder="email1@example.com, email2@example.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>BCC (copie cachée)</Label>
            <Input
              type="email"
              value={emailData.bcc}
              onChange={(e) => setEmailData(prev => ({...prev, bcc: e.target.value}))}
              placeholder="email1@example.com, email2@example.com"
            />
          </div>

          <div className="space-y-2">
            <Label>Message personnalisé</Label>
            <Textarea
              value={emailData.customMessage}
              onChange={(e) => setEmailData(prev => ({...prev, customMessage: e.target.value}))}
              placeholder="Ajoutez un message personnalisé à votre email..."
              rows={4}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="includePaymentLink"
                checked={emailData.includePaymentLink}
                onCheckedChange={(checked) => 
                  setEmailData(prev => ({...prev, includePaymentLink: !!checked}))
                }
              />
              <Label htmlFor="includePaymentLink" className="text-sm">
                Inclure un lien de paiement Stripe
              </Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox
                id="includePdf"
                checked={emailData.includePdf}
                onCheckedChange={(checked) => 
                  setEmailData(prev => ({...prev, includePdf: !!checked}))
                }
              />
              <Label htmlFor="includePdf" className="text-sm">
                Inclure la facture en PDF en pièce jointe
              </Label>
            </div>
          </div>

          {emailData.includePaymentLink && (
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Lien de paiement:</strong> Un bouton de paiement sécurisé sera inclus dans l'email, 
                permettant au client de payer directement par carte bancaire via Stripe.
              </p>
            </div>
          )}

          <div className="flex gap-2 pt-4">
            <Button 
              onClick={handleSend} 
              className="flex-1"
              disabled={isLoading || !emailData.to}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Envoi en cours...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Envoyer l'email
                </>
              )}
            </Button>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Annuler
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}





