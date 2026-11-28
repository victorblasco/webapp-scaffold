class Auth::ChangePasswordParamsValidator
  include ActiveModel::Validations

  attr_accessor :current_password, :new_password, :new_password_confirmation

  validates :current_password, presence: true
  validates :new_password, presence: true, length: { minimum: 6 }
  validates :new_password_confirmation, presence: true
  validate :passwords_must_match

  def initialize(params)
    params ||= {}

    @current_password = params[:current_password]
    @new_password = params[:new_password]
    @new_password_confirmation = params[:new_password_confirmation]
  end

  private

  def passwords_must_match
    return if new_password == new_password_confirmation

    errors.add(:new_password_confirmation, "doesn't match new password")
  end
end
