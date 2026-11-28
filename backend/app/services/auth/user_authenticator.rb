class Auth::UserAuthenticator
  attr_reader :email, :password

  def initialize(email:, password:)
    @email = email
    @password = password
  end

  def authenticate!
    user = User.find_by(email: email)
    return unless user
    return unless Rails.configuration.x.fake_auth || user.authenticate(password)

    # Block unverified users from logging in
    return { error: :not_verified } unless user.verified_at.present?

    # Only generate a new API key if the user doesn't have one (first login or after logout)
    # This allows the same API key to work across multiple devices
    user.regenerate_api_key if user.api_key.blank?

    return user
  end
end
