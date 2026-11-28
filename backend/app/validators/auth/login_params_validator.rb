class Auth::LoginParamsValidator
  include ActiveModel::Validations

  attr_accessor :email, :password

  validates :email, presence: true
  # With FAKE_AUTH any password works, however short
  validates :password, presence: true, length: { minimum: 6 }, unless: -> { Rails.configuration.x.fake_auth }

  def initialize(params)
    params ||= {}

    @email = params[:email]
    @password = params[:password]
  end
end
