import { SITE_URL, hotelData } from '@/data/hotel'

export interface BookingEmailPayload {
  name: string
  mobile: string
  email: string
  checkIn: string
  checkOut: string
  nights: number
  guests: number
  roomType: string
  specialRequests: string
  sourcePage: string
}

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const formatStayDate = (isoDate: string): string => {
  const parsed = Date.parse(`${isoDate}T00:00:00Z`)
  if (Number.isNaN(parsed)) return isoDate
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(parsed))
}

const formatIstTimestamp = (): string =>
  new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  }).format(new Date()) + ' IST'

export const buildBookingEnquiryEmail = (
  enquiry: BookingEmailPayload
): { subject: string; html: string; text: string } => {
  const checkInPretty = formatStayDate(enquiry.checkIn)
  const checkOutPretty = formatStayDate(enquiry.checkOut)
  const nightsLabel = `${enquiry.nights} ${enquiry.nights === 1 ? 'Night' : 'Nights'}`
  const guestsLabel = `${enquiry.guests} ${enquiry.guests === 1 ? 'Guest' : 'Guests'}`
  const receivedAt = formatIstTimestamp()

  const matchedRoom = hotelData.rooms.find((room) => room.name === enquiry.roomType)
  const tariffDisplay = matchedRoom
    ? `₹${matchedRoom.priceDisplay} / night`
    : 'Custom / Best Available'
  const estimatedTotal = matchedRoom
    ? `₹${(matchedRoom.priceInr * enquiry.nights).toLocaleString('en-IN')} (est.)`
    : 'On request'

  const guestReplyMessage = [
    `Namaste ${enquiry.name},`,
    `Thank you for your booking enquiry at ${hotelData.name}, Rishikesh.`,
    `Room: ${enquiry.roomType}`,
    `Dates: ${checkInPretty} to ${checkOutPretty} (${nightsLabel}, ${guestsLabel})`,
    `We are checking availability and will confirm your booking shortly.`,
  ].join('\n')

  const guestWhatsappHref = `https://wa.me/91${enquiry.mobile}?text=${encodeURIComponent(guestReplyMessage)}`
  const guestPhoneHref = `tel:+91${enquiry.mobile}`
  const logoUrl = `${SITE_URL}${hotelData.logoPath}`

  const subject = `[Booking Enquiry] ${enquiry.name} · ${enquiry.roomType} (${checkInPretty} – ${checkOutPretty})`

  const text = [
    `NEW BOOKING ENQUIRY — ${hotelData.name.toUpperCase()}`,
    `Received: ${receivedAt}`,
    ``,
    `STAY SUMMARY`,
    `- Guest: ${enquiry.name}`,
    `- Mobile: +91 ${enquiry.mobile}`,
    `- Email: ${enquiry.email || 'Not provided'}`,
    `- Room Type: ${enquiry.roomType} (${tariffDisplay})`,
    `- Check-in: ${checkInPretty}`,
    `- Check-out: ${checkOutPretty} (${nightsLabel})`,
    `- Guests: ${guestsLabel}`,
    `- Indicative Room Total: ${estimatedTotal}`,
    `- Special Requests: ${enquiry.specialRequests || 'None'}`,
    `- Source Page: ${enquiry.sourcePage}`,
    ``,
    `Quick WhatsApp Reply: ${guestWhatsappHref}`,
  ].join('\n')

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#FAF7F2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#091E38;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#FAF7F2;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border:1px solid #E5DDD0;border-radius:14px;overflow:hidden;">

          <!-- Brand Header -->
          <tr>
            <td style="background-color:#091E38;padding:24px 28px;border-bottom:3px solid #C68B2C;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="60" valign="middle">
                    <img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(hotelData.name)}" width="52" height="52" style="display:block;width:52px;height:52px;border-radius:50%;background-color:#FFFFFF;border:2px solid #C68B2C;" />
                  </td>
                  <td valign="middle" style="padding-left:14px;">
                    <div style="font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:700;color:#FAF7F2;line-height:1.2;">
                      ${escapeHtml(hotelData.name)}
                    </div>
                    <div style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#E8B86D;margin-top:4px;">
                      Muni Ki Reti · Rishikesh
                    </div>
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;padding:6px 12px;border-radius:999px;background-color:#163D34;color:#FAF7F2;font-size:11px;font-weight:600;letter-spacing:0.6px;text-transform:uppercase;border:1px solid rgba(232,184,109,0.35);">
                      New Enquiry
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Stay Highlights Strip -->
          <tr>
            <td style="background-color:#F2ECE1;padding:22px 28px;border-bottom:1px solid #E5DDD0;">
              <div style="font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#163D34;margin-bottom:6px;">
                Reservation Request Summary
              </div>
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:700;color:#0F3057;line-height:1.25;">
                ${escapeHtml(enquiry.name)} · ${escapeHtml(enquiry.roomType)}
              </div>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:16px;">
                <tr>
                  <td width="33%" style="background-color:#FFFFFF;border:1px solid #E5DDD0;border-radius:8px;padding:12px 14px;" valign="top">
                    <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.7px;color:#474743;">Check-in</div>
                    <div style="font-size:15px;font-weight:700;color:#091E38;margin-top:4px;">${escapeHtml(checkInPretty)}</div>
                    <div style="font-size:12px;color:#474743;margin-top:2px;">From ${escapeHtml(hotelData.policies.checkInTime)}</div>
                  </td>
                  <td width="8">&nbsp;</td>
                  <td width="33%" style="background-color:#FFFFFF;border:1px solid #E5DDD0;border-radius:8px;padding:12px 14px;" valign="top">
                    <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.7px;color:#474743;">Check-out</div>
                    <div style="font-size:15px;font-weight:700;color:#091E38;margin-top:4px;">${escapeHtml(checkOutPretty)}</div>
                    <div style="font-size:12px;color:#474743;margin-top:2px;">By ${escapeHtml(hotelData.policies.checkOutTime)}</div>
                  </td>
                  <td width="8">&nbsp;</td>
                  <td width="33%" style="background-color:#FFFFFF;border:1px solid #E5DDD0;border-radius:8px;padding:12px 14px;" valign="top">
                    <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.7px;color:#474743;">Stay &amp; Guests</div>
                    <div style="font-size:15px;font-weight:700;color:#091E38;margin-top:4px;">${escapeHtml(nightsLabel)}</div>
                    <div style="font-size:12px;color:#163D34;font-weight:600;margin-top:2px;">${escapeHtml(guestsLabel)}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Guest Details Table -->
          <tr>
            <td style="padding:24px 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #E5DDD0;border-radius:10px;border-collapse:separate;border-spacing:0;overflow:hidden;">
                <tr>
                  <td width="36%" style="padding:12px 16px;background-color:#FAF7F2;border-bottom:1px solid #E5DDD0;font-size:13px;font-weight:600;color:#474743;">Guest Name</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #E5DDD0;font-size:14px;font-weight:600;color:#091E38;">${escapeHtml(enquiry.name)}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#FAF7F2;border-bottom:1px solid #E5DDD0;font-size:13px;font-weight:600;color:#474743;">Mobile Number</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #E5DDD0;font-size:14px;font-weight:600;">
                    <a href="${escapeHtml(guestPhoneHref)}" style="color:#0F3057;text-decoration:none;">+91 ${escapeHtml(enquiry.mobile)}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#FAF7F2;border-bottom:1px solid #E5DDD0;font-size:13px;font-weight:600;color:#474743;">Email Address</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #E5DDD0;font-size:14px;color:#091E38;">
                    ${
                      enquiry.email
                        ? `<a href="mailto:${escapeHtml(enquiry.email)}" style="color:#0F3057;text-decoration:underline;">${escapeHtml(enquiry.email)}</a>`
                        : '<span style="color:#77736D;">Not provided</span>'
                    }
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#FAF7F2;border-bottom:1px solid #E5DDD0;font-size:13px;font-weight:600;color:#474743;">Room &amp; Tariff</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #E5DDD0;font-size:14px;color:#091E38;">
                    <strong>${escapeHtml(enquiry.roomType)}</strong>
                    <span style="color:#474743;"> · ${escapeHtml(tariffDisplay)}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#FAF7F2;border-bottom:1px solid #E5DDD0;font-size:13px;font-weight:600;color:#474743;">Indicative Total</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #E5DDD0;font-size:14px;font-weight:700;color:#163D34;">${escapeHtml(estimatedTotal)}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#FAF7F2;border-bottom:1px solid #E5DDD0;font-size:13px;font-weight:600;color:#474743;">Special Requests</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #E5DDD0;font-size:14px;color:#091E38;line-height:1.5;">
                    ${
                      enquiry.specialRequests
                        ? escapeHtml(enquiry.specialRequests)
                        : '<span style="color:#77736D;">None</span>'
                    }
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#FAF7F2;font-size:13px;font-weight:600;color:#474743;">Source &amp; Time</td>
                  <td style="padding:12px 16px;font-size:13px;color:#474743;">
                    Page: <strong>${escapeHtml(enquiry.sourcePage)}</strong> · ${escapeHtml(receivedAt)}
                  </td>
                </tr>
              </table>

              <!-- Front Desk Quick Action Buttons -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:22px;">
                <tr>
                  <td align="center">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="border-radius:999px;background-color:#C68B2C;">
                          <a href="${escapeHtml(guestWhatsappHref)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:12px 24px;font-size:14px;font-weight:700;color:#091E38;text-decoration:none;border-radius:999px;">
                            Reply on WhatsApp
                          </a>
                        </td>
                        <td width="12">&nbsp;</td>
                        <td style="border-radius:999px;background-color:#0F3057;">
                          <a href="${escapeHtml(guestPhoneHref)}" style="display:inline-block;padding:12px 24px;font-size:14px;font-weight:700;color:#FFFFFF;text-decoration:none;border-radius:999px;">
                            Call +91 ${escapeHtml(enquiry.mobile)}
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#091E38;padding:18px 28px;text-align:center;">
              <div style="font-size:12px;color:#FAF7F2;font-weight:600;">
                ${escapeHtml(hotelData.name)} · 2-Hour Enquiry Response Target
              </div>
              <div style="font-size:11px;color:#C8C6C2;margin-top:4px;line-height:1.5;">
                ${escapeHtml(hotelData.address.full)}
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  return { subject, html, text }
}
