module Api
  # Persists the authenticated user's preferred UI/email locale.
  # Called by the frontend sidebar language toggle so the choice survives
  # across devices and drives the language of outgoing notification emails.
  class LocaleController < AppController
    # PATCH /api/locale
    def update
      locale = params[:locale].to_s
      unless User::VALID_LOCALES.include?(locale)
        return render json: { error: "Invalid locale. Supported: #{User::VALID_LOCALES.join(', ')}" },
                      status: :unprocessable_content
      end

      current_user.update!(locale: locale)
      render json: { locale: current_user.locale }
    end
  end
end
