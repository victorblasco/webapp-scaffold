module Authorizable
  extend ActiveSupport::Concern

  included do
    helper_method :current_user

    before_action :authenticate_user
  end

  def current_user
    return @current_user if defined?(@current_user)

    # A blank header must never match: logged-out users have api_key = NULL.
    # Unverified users have a key too (it's generated on create), but can't use it.
    api_key = request.headers['X-Auth']
    @current_user = api_key.present? ? User.where.not(verified_at: nil).find_by(api_key: api_key) : nil
  end

  private

  def authenticate_user
    return head :unauthorized unless current_user
  end

  def authenticate_admin
    return head :forbidden unless current_user&.is_admin
  end
end
