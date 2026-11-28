class Auth::SignupParamsValidator
  include ActiveModel::Validations

  attr_accessor :email, :name, :password

  validates :email, presence: true
  validates :name, presence: true
  validates :password, presence: true, length: { minimum: 6 }

  def initialize(params)
    params ||= {}

    @email = params[:email]
    @name = params[:name]
    @password = params[:password]
  end
end
